import { useAuth } from '../context/AuthContext'
import { logout } from '../firebase/authService'
import { useNavigate } from 'react-router-dom'

const navItems = {
  admin: [
    { label: 'Dashboard', icon: '📊' },
    { label: 'Builders', icon: '🏗️' },
    { label: 'Sales Managers', icon: '👥' },
    { label: 'Members', icon: '👤' },
    { label: 'Players', icon: '🎮' }
  ],
  builder: [
    { label: 'Dashboard', icon: '🏗️' },
    { label: 'Sales Managers', icon: '👥' },
    { label: 'Members', icon: '👤' },
    { label: 'Players', icon: '🎮' }
  ],
  sales_manager: [
    { label: 'Dashboard', icon: '📊' },
    { label: 'Members', icon: '👤' },
    { label: 'Players', icon: '🎮' }
  ],
}

function Sidebar({ activePage, setActivePage }) {
  const { role, profile, logoutUser } = useAuth()
  const navigate = useNavigate()
  const items = navItems[role] || []

  const handleLogout = () => {
    logout()
    logoutUser()
    navigate('/')
  }

  const initials = (profile?.name || profile?.email || 'U')
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <div
      className="fixed left-0 top-0 h-screen flex flex-col"
      style={{ width: '240px', backgroundColor: '#030712', borderRight: '1px solid #1F2937' }}
    >
      {/* Logo */}
      <div className="p-6 flex items-center gap-3" style={{ borderBottom: '1px solid #1F2937' }}>
        <div
          className="flex items-center justify-center rounded-lg text-white text-sm font-bold"
          style={{ width: '32px', height: '32px', background: 'linear-gradient(135deg, #6366F1, #A855F7)', flexShrink: 0 }}
        >
          🏢
        </div>
        <span style={{ color: '#F9FAFB', fontSize: '20px', fontWeight: 700 }}>RealEstateVR</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 flex flex-col gap-1">
        {items.map((item) => {
          const isActive = activePage === item.label
          return (
            <button
              key={item.label}
              onClick={() => setActivePage(item.label)}
              className="w-full flex items-center gap-3 text-sm transition-all duration-150 relative"
              style={{
                padding: '10px 16px',
                borderRadius: '8px',
                fontWeight: 500,
                fontSize: '14px',
                textAlign: 'left',
                backgroundColor: isActive ? '#1E293B' : 'transparent',
                color: isActive ? '#F9FAFB' : '#9CA3AF',
                borderLeft: isActive ? '4px solid #6366F1' : '4px solid transparent',
              }}
            >
              <span style={{ color: isActive ? '#6366F1' : '#9CA3AF', fontSize: '16px' }}>
                {item.icon}
              </span>
              {item.label}
            </button>
          )
        })}
      </nav>

      {/* User profile */}
      <div className="p-4" style={{ borderTop: '1px solid #1F2937' }}>
        <div className="flex items-center gap-3 mb-3">
          <div
            className="rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
            style={{ width: '32px', height: '32px', backgroundColor: '#6366F1', fontSize: '11px' }}
          >
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate" style={{ color: '#F9FAFB' }}>
              {profile?.name || 'User'}
            </p>
            <p className="text-xs truncate" style={{ color: '#9CA3AF' }}>
              {role?.replace('_', ' ')}
            </p>
          </div>
        </div>
        <button
  onClick={handleLogout}
  className="w-full text-sm font-medium transition-all duration-150"
  style={{
    padding: '8px 12px',
    borderRadius: '8px',
    backgroundColor: 'rgba(239,68,68,0.1)',
    border: '1px solid rgba(239,68,68,0.3)',
    color: '#F87171',
  }}
  onMouseEnter={e => {
    e.currentTarget.style.backgroundColor = 'rgba(239,68,68,0.2)'
    e.currentTarget.style.color = '#FCA5A5'
  }}
  onMouseLeave={e => {
    e.currentTarget.style.backgroundColor = 'rgba(239,68,68,0.1)'
    e.currentTarget.style.color = '#F87171'
    e.currentTarget.style.transform = 'scale(1)'
  }}
  onMouseDown={e => {
    e.currentTarget.style.backgroundColor = '#DC2626'
    e.currentTarget.style.color = '#FFFFFF'
    e.currentTarget.style.transform = 'scale(0.97)'
  }}
  onMouseUp={e => {
    e.currentTarget.style.backgroundColor = 'rgba(239,68,68,0.2)'
    e.currentTarget.style.color = '#FCA5A5'
    e.currentTarget.style.transform = 'scale(1)'
  }}
>
  Sign Out
</button>
      </div>
    </div>
  )
}

export default Sidebar

