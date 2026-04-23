import { useState } from 'react'

function CreateUserModal({ isOpen, onClose, onSubmit, role }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [type, setType] = useState('')

  if (!isOpen) return null

  const handleSubmit = () => {
    if (!name || !email || !password || !type) {
      alert('Please fill all fields')
      return
    }
    onSubmit({ name, email, password, type })
    setName('')
    setEmail('')
    setPassword('')
    setType('')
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
  }

  const labelStyle = {
    display: 'block',
    color: '#9CA3AF',
    fontSize: '14px',
    fontWeight: 500,
    marginBottom: '6px',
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
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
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
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between"
          style={{ marginBottom: '28px' }}
        >
          <div>
            <h2
              style={{
                color: '#F9FAFB',
                fontSize: '20px',
                fontWeight: 600,
                marginBottom: '4px',
              }}
            >
              Add {role}
            </h2>
            <p style={{ color: '#9CA3AF', fontSize: '14px' }}>
              Fill in the details to create a new {role?.toLowerCase()}
            </p>
          </div>

          <button
            onClick={onClose}
            style={{
              backgroundColor: 'transparent',
              border: '1px solid #1F2937',
              borderRadius: '8px',
              color: '#9CA3AF',
              fontSize: '16px',
              width: '32px',
              height: '32px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#F9FAFB'
              e.currentTarget.style.backgroundColor = '#1E293B'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#9CA3AF'
              e.currentTarget.style.backgroundColor = 'transparent'
            }}
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <div className="flex flex-col gap-4">
          <div>
            <label style={labelStyle}>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              style={inputStyle}
              onFocus={(e) => (e.target.style.borderColor = '#6366F1')}
              onBlur={(e) => (e.target.style.borderColor = '#1F2937')}
            />
          </div>

          <div>
            <label style={labelStyle}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="john@example.com"
              style={inputStyle}
              onFocus={(e) => (e.target.style.borderColor = '#6366F1')}
              onBlur={(e) => (e.target.style.borderColor = '#1F2937')}
            />
          </div>

          <div>
            <label style={labelStyle}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={inputStyle}
              onFocus={(e) => (e.target.style.borderColor = '#6366F1')}
              onBlur={(e) => (e.target.style.borderColor = '#1F2937')}
            />
          </div>

          <div>
            <label style={labelStyle}>
              Type
            </label>
            <input
              type="text"
              value={type}
              onChange={(e) => setType(e.target.value)}
              placeholder={
                role === 'Builder'
                  ? 'builder1'
                  : role === 'Sales Manager'
                  ? 'sm1'
                  : 'member1'
              }
              style={inputStyle}
              onFocus={(e) => (e.target.style.borderColor = '#6366F1')}
              onBlur={(e) => (e.target.style.borderColor = '#1F2937')}
            />
          </div>

          {/* Divider */}
          <div style={{ borderTop: '1px solid #1F2937', margin: '4px 0' }} />

          <div className="flex gap-3">
            <button
              onClick={onClose}
              style={{
                flex: 1,
                padding: '12px',
                backgroundColor: 'transparent',
                border: '1px solid #1F2937',
                borderRadius: '8px',
                color: '#F9FAFB',
                fontSize: '14px',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'background-color 0.15s',
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = '#1E293B')
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = 'transparent')
              }
            >
              Cancel
            </button>

            <button
              onClick={handleSubmit}
              style={{
                flex: 1,
                padding: '12px',
                backgroundColor: '#6366F1',
                border: 'none',
                borderRadius: '8px',
                color: '#FFFFFF',
                fontSize: '14px',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'background-color 0.15s',
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = '#4F46E5')
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = '#6366F1')
              }
            >
              Create
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CreateUserModal


