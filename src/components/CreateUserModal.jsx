import { useState } from 'react'

function CreateUserModal({ isOpen, onClose, onSubmit, role }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [type, setType] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [address, setAddress] = useState('')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [emailError, setEmailError] = useState('')
  const [phoneError, setPhoneError] = useState('')
  if (!isOpen) return null

  const isBuilder = role === 'Builder'
  const isSalesManager = role === 'Sales Manager'

const handleSubmit = async () => {
  if (!name || !email || !password || !type) {
    alert('Please fill all required fields')
    return
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
  if (!emailRegex.test(email.trim())) {
    setEmailError('Enter a valid email address')
    return
  }

  if (isBuilder && (!companyName || !address || !phone)) {
    alert('Please fill all company details')
    return
  }

  if (isSalesManager && !phone) {
    alert('Please enter phone number')
    return
  }

  // Phone validation for builder and sales manager
  if ((isBuilder || isSalesManager) && phone) {
    const phoneRegex = /^[6-9]\d{9}$/
    if (!phoneRegex.test(phone.trim())) {
      setPhoneError('Enter a valid 10-digit Indian mobile number')
      return
    }
  }

  setEmailError('')
  setPhoneError('')
  setLoading(true)
  await onSubmit({
    name,
    email: email.trim(),
    password,
    type,
    ...(isBuilder && { companyName, address, phone: `+91${phone.trim()}` }),
    ...(isSalesManager && { phone: `+91${phone.trim()}` })
  })
  setLoading(false)
  setName(''); setEmail(''); setPassword(''); setType('')
  setCompanyName(''); setAddress(''); setPhone('')
  onClose()
}

  const inputStyle = {
    width: '100%',
    backgroundColor: '#0F172A',
    border: '1px solid #1F2937',
    borderRadius: '8px',
    padding: '12px 16px',
    fontSize: '14px',
    color: '#F9FAFB',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.15s',
  }

  const labelStyle = {
    display: 'block',
    color: '#9CA3AF',
    fontSize: '14px',
    fontWeight: 500,
    marginBottom: '6px',
  }

  const handleFocus = e => e.target.style.borderColor = '#6366F1'
  const handleBlur = e => e.target.style.borderColor = '#1F2937'
  const handlePhoneChange = e => {
    setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
    setPhoneError('')
  }

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0,0,0,0.7)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 50,
        padding: '16px',
      }}
      onClick={e => { if (e.target === e.currentTarget && !loading) onClose() }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '520px',
          backgroundColor: '#111827',
          border: '1px solid #1F2937',
          borderRadius: '16px',
          padding: '32px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '28px' }}>
          <div>
            <h2 style={{ color: '#F9FAFB', fontSize: '20px', fontWeight: 600, marginBottom: '4px' }}>
              Create {role}
            </h2>
            <p style={{ color: '#9CA3AF', fontSize: '14px' }}>
              Fill in the details to create a new {role?.toLowerCase()}
            </p>
          </div>
          <button
            onClick={onClose}
            disabled={loading}
            style={{
              backgroundColor: 'transparent',
              border: '1px solid #1F2937',
              borderRadius: '8px',
              color: '#9CA3AF',
              fontSize: '16px',
              width: '32px',
              height: '32px',
              cursor: loading ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              opacity: loading ? 0.5 : 1,
              transition: 'background-color 0.15s, color 0.15s',
            }}
            onMouseEnter={e => { if (!loading) { e.currentTarget.style.backgroundColor = '#1E293B'; e.currentTarget.style.color = '#F9FAFB' }}}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#9CA3AF' }}
          >
            ✕
          </button>
        </div>

        {/* Fields */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

          {/* Full Name */}
          <div>
            <label style={labelStyle}>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Enter full name"
              disabled={loading}
              style={{ ...inputStyle, opacity: loading ? 0.6 : 1 }}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
          </div>

          {/* Email */}
          <div>
            <label style={labelStyle}>Email</label>
            <input
              type="email"
              value={email}
              onChange={e => { setEmail(e.target.value); setEmailError('') }}
              placeholder="Enter email"
              disabled={loading}
              style={{ ...inputStyle, opacity: loading ? 0.6 : 1 }}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
            {emailError ? (
              <p style={{ color: '#F87171', fontSize: '12px', marginTop: '6px' }}>
                {emailError}
              </p>
            ) : null}
          </div>

          {/* Password */}
          <div>
            <label style={labelStyle}>Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              disabled={loading}
              style={{ ...inputStyle, opacity: loading ? 0.6 : 1 }}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
          </div>

          {/* Type */}
          <div>
            <label style={labelStyle}>
              Type
              <span style={{ color: '#4B5563', fontWeight: 400, marginLeft: '6px', fontSize: '13px' }}>
                (e.g. {role === 'Builder' ? 'builder1' : role === 'Sales Manager' ? 'sm1' : 'member1'})
              </span>
            </label>
            <input
              type="text"
              value={type}
              onChange={e => setType(e.target.value)}
              placeholder="Enter type"
              disabled={loading}
              style={{ ...inputStyle, opacity: loading ? 0.6 : 1 }}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
          </div>

{/* Builder-only company fields */}
{isBuilder && (
  <div style={{ borderTop: '1px solid #1F2937', paddingTop: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
    <p style={{ color: '#4B5563', fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
      Company Details
    </p>

    {/* Company Name */}
    <div>
      <label style={labelStyle}>Company Name</label>
      <input
        type="text"
        value={companyName}
        onChange={e => setCompanyName(e.target.value)}
        placeholder="Enter company name"
        disabled={loading}
        style={{ ...inputStyle, opacity: loading ? 0.6 : 1 }}
        onFocus={handleFocus}
        onBlur={handleBlur}
      />
    </div>

    {/* Address */}
    <div>
      <label style={labelStyle}>Address</label>
      <textarea
        value={address}
        onChange={e => setAddress(e.target.value)}
        placeholder="Enter address"
        disabled={loading}
        rows={2}
        style={{
          ...inputStyle,
          resize: 'none',
          opacity: loading ? 0.6 : 1,
          fontFamily: 'inherit',
        }}
        onFocus={handleFocus}
        onBlur={handleBlur}
      />
    </div>

    {/* Phone */}
    <div>
      <label style={labelStyle}>Phone No</label>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <span
          style={{
            backgroundColor: '#0F172A',
            border: '1px solid #1F2937',
            borderRight: 'none',
            borderRadius: '8px 0 0 8px',
            padding: '12px 12px',
            color: '#F9FAFB',
            fontSize: '14px',
            opacity: loading ? 0.6 : 1,
          }}
        >
          +91
        </span>
        <input
          type="tel"
          inputMode="numeric"
          value={phone}
          onChange={handlePhoneChange}
          placeholder="9876543210"
          disabled={loading}
          style={{
            ...inputStyle,
            borderRadius: '0 8px 8px 0',
            opacity: loading ? 0.6 : 1,
          }}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
      </div>
    </div>

    {/*  Error message --> Phone validation */}
    {phoneError ? (
      <p style={{ color: '#F87171', fontSize: '12px', marginTop: '6px' }}>
        {phoneError}
      </p>
    ) : null}
  </div>
)}

{isSalesManager && (
  <div style={{ borderTop: '1px solid #1F2937', paddingTop: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
    <p style={{ color: '#4B5563', fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
      Contact Details
    </p>

    <div>
      <label style={labelStyle}>Phone No</label>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <span
          style={{
            backgroundColor: '#0F172A',
            border: '1px solid #1F2937',
            borderRight: 'none',
            borderRadius: '8px 0 0 8px',
            padding: '12px 12px',
            color: '#F9FAFB',
            fontSize: '14px',
            opacity: loading ? 0.6 : 1,
          }}
        >
          +91
        </span>
        <input
          type="tel"
          inputMode="numeric"
          value={phone}
          onChange={handlePhoneChange}
          placeholder="9876543210"
          disabled={loading}
          style={{
            ...inputStyle,
            borderRadius: '0 8px 8px 0',
            opacity: loading ? 0.6 : 1,
          }}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
      </div>
    </div>

    {/*  Error message --> Phone validation */}
    {phoneError ? (
      <p style={{ color: '#F87171', fontSize: '12px', marginTop: '6px' }}>
        {phoneError}
      </p>
    ) : null}
  </div>
)}

          {/* Divider */}
          <div style={{ borderTop: '1px solid #1F2937', marginTop: '4px' }} />

          {/* Actions */}
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={onClose}
              disabled={loading}
              style={{
                flex: 1,
                padding: '12px',
                backgroundColor: 'transparent',
                border: '1px solid #1F2937',
                borderRadius: '8px',
                color: '#F9FAFB',
                fontSize: '14px',
                fontWeight: 500,
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.5 : 1,
                transition: 'background-color 0.15s',
              }}
              onMouseEnter={e => { if (!loading) e.currentTarget.style.backgroundColor = '#1E293B' }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent' }}
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading}
              style={{
                flex: 1,
                padding: '12px',
                backgroundColor: loading ? '#4338CA' : '#6366F1',
                border: 'none',
                borderRadius: '8px',
                color: '#FFFFFF',
                fontSize: '14px',
                fontWeight: 700,
                cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'background-color 0.15s',
              }}
              onMouseEnter={e => { if (!loading) e.currentTarget.style.backgroundColor = '#4F46E5' }}
              onMouseLeave={e => { if (!loading) e.currentTarget.style.backgroundColor = '#6366F1' }}
            >
              {loading ? (
                <>
                  <div style={{
                    width: '16px', height: '16px',
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderTopColor: '#FFFFFF',
                    borderRadius: '50%',
                    animation: 'spin 0.8s linear infinite',
                  }} />
                  <span>Creating...</span>
                  <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                </>
              ) : (
                <span>Create</span>
              )}
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}

export default CreateUserModal

