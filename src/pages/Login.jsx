import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginWithEmail } from '../firebase/authService'
import { useAuth } from '../context/AuthContext'

const ROLES = [
  { label: 'Admin', value: 'admin', icon: '🧑‍💼'},
  { label: 'Builder', value: 'builder', icon: '🏗️' },
  { label: 'Sales Manager', value: 'sales_manager', icon: '👥' },
  { label: 'Member', value: 'member', icon: '👤' },
]

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [selectedRole, setSelectedRole] = useState('admin')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { userData, error: err } = await loginWithEmail(email, password)
    if (err || !userData) {
      setError(err || 'Login failed')
      setLoading(false)
      return
    }
    login(userData)
    navigate('/dashboard')
    setLoading(false)
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{ backgroundColor: '#030712' }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(99,102,241,0.15), transparent)',
        }}
      />

      <div
        className="relative w-full"
        style={{
          maxWidth: '480px',
          backgroundColor: '#111827',
          border: '1px solid #1F2937',
          borderRadius: '16px',
          padding: '40px',
        }}
      >
        {/* Brand */}
        <div className="flex items-center gap-3 mb-8">
          <div
            className="flex items-center justify-center rounded-lg text-white font-bold"
            style={{ width: '36px', height: '36px', background: 'linear-gradient(135deg, #6366F1, #A855F7)', fontSize: '16px' }}
          >
            🏢
          </div>
          <span style={{ color: '#F9FAFB', fontSize: '20px', fontWeight: 700 }}>RealEstateVR</span>
        </div>

        {/* Heading */}
        <h1 style={{ color: '#F9FAFB', fontSize: '30px', fontWeight: 700, lineHeight: '36px', marginBottom: '8px' }}>
          Welcome back
        </h1>
        <p style={{ color: '#9CA3AF', fontSize: '14px', marginBottom: '32px' }}>
          Sign in to your account to continue
        </p>

        {/* Role selector */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {ROLES.map((r) => {
            const isActive = selectedRole === r.value
            return (
              <button
                key={r.value}
                type="button"
                onClick={() => setSelectedRole(r.value)}
                className="flex items-center gap-2 text-sm font-medium transition-all duration-150"
                style={{
                  padding: '10px 14px',
                  borderRadius: '8px',
                  backgroundColor: isActive ? 'rgba(99,102,241,0.1)' : 'transparent',
                  border: isActive ? '1px solid #6366F1' : '1px solid #1F2937',
                  color: isActive ? '#F9FAFB' : '#9CA3AF',
                  boxShadow: isActive ? '0 0 15px rgba(99,102,241,0.4)' : 'none',
                }}
              >
                <span style={{ color: isActive ? '#6366F1' : '#9CA3AF' }}>{r.icon}</span>
                {r.label}
              </button>
            )
          })}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {error && (
            <div
              style={{
                backgroundColor: 'rgba(239,68,68,0.1)',
                border: '1px solid rgba(239,68,68,0.3)',
                color: '#F87171',
                fontSize: '14px',
                padding: '12px 16px',
                borderRadius: '8px',
              }}
            >
              {error}
            </div>
          )}

          <div>
            <label style={{ display: 'block', color: '#9CA3AF', fontSize: '14px', fontWeight: 500, marginBottom: '6px' }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              style={{
                width: '100%',
                backgroundColor: '#0F172A',
                border: '1px solid #1F2937',
                borderRadius: '8px',
                padding: '12px 16px',
                fontSize: '14px',
                color: '#F9FAFB',
                outline: 'none',
                boxSizing: 'border-box',
              }}
              onFocus={e => e.target.style.borderColor = '#6366F1'}
              onBlur={e => e.target.style.borderColor = '#1F2937'}
            />
          </div>

          <div>
            <label style={{ display: 'block', color: '#9CA3AF', fontSize: '14px', fontWeight: 500, marginBottom: '6px' }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              style={{
                width: '100%',
                backgroundColor: '#0F172A',
                border: '1px solid #1F2937',
                borderRadius: '8px',
                padding: '12px 16px',
                fontSize: '14px',
                color: '#F9FAFB',
                outline: 'none',
                boxSizing: 'border-box',
              }}
              onFocus={e => e.target.style.borderColor = '#6366F1'}
              onBlur={e => e.target.style.borderColor = '#1F2937'}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              backgroundColor: loading ? '#4338CA' : '#6366F1',
              color: '#FFFFFF',
              fontSize: '14px',
              fontWeight: 700,
              padding: '14px',
              borderRadius: '8px',
              border: 'none',
              cursor: loading ? 'not-allowed' : 'pointer',
              marginTop: '8px',
              transition: 'background-color 0.15s',
            }}
            onMouseEnter={e => { if (!loading) e.currentTarget.style.backgroundColor = '#4F46E5' }}
            onMouseLeave={e => { if (!loading) e.currentTarget.style.backgroundColor = '#6366F1' }}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login