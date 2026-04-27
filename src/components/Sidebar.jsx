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

function Sidebar({ activePage, setActivePage, collapsed, onToggle }) {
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
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        width: collapsed ? '64px' : '240px',
        backgroundColor: '#030712',
        borderRight: '1px solid #1F2937',
        transition: 'width 0.25s ease',
        overflow: 'hidden',
      }}
    >
      {/* Logo + toggle */}
      <div
        style={{
          borderBottom: '1px solid #1F2937',
          padding: collapsed ? '16px 0' : '18px 20px',
          display: 'flex',
          flexDirection: collapsed ? 'column' : 'row',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'space-between',
          gap: collapsed ? '8px' : '0',
          transition: 'padding 0.25s ease',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '32px',
              height: '32px',
              background: 'linear-gradient(135deg, #6366F1, #A855F7)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            🏢
          </div>
          {!collapsed && (
            <span style={{ color: '#F9FAFB', fontSize: '20px', fontWeight: 700, whiteSpace: 'nowrap' }}>
              RealEstateVR
            </span>
          )}
        </div>

        <button
          onClick={onToggle}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          style={{
            backgroundColor: 'transparent',
            border: '1px solid #1F2937',
            borderRadius: '6px',
            color: '#9CA3AF',
            fontSize: '16px',
            fontWeight: 700,
            width: '26px',
            height: '26px',
            flexShrink: 0,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background-color 0.15s, color 0.15s',
            lineHeight: 1,
          }}
          onMouseEnter={e => {
            e.currentTarget.style.backgroundColor = '#1E293B'
            e.currentTarget.style.color = '#F9FAFB'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.backgroundColor = 'transparent'
            e.currentTarget.style.color = '#9CA3AF'
          }}
        >
          {collapsed ? '›' : '‹'}
        </button>
      </div>

      {/* Nav */}
      <nav
        style={{
          flex: 1,
          padding: collapsed ? '16px 8px' : '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
        }}
      >
        {items.map((item) => {
          const isActive = activePage === item.label
          return (
            <button
              key={item.label}
              onClick={() => setActivePage(item.label)}
              title={collapsed ? item.label : undefined}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: collapsed ? 'center' : 'flex-start',
                gap: collapsed ? 0 : '12px',
                padding: collapsed ? '10px 0' : '10px 16px',
                borderRadius: '8px',
                fontWeight: 500,
                fontSize: '14px',
                cursor: 'pointer',
                backgroundColor: isActive ? '#1E293B' : 'transparent',
                color: isActive ? '#F9FAFB' : '#9CA3AF',
                transition: 'background-color 0.15s, color 0.15s',
                ...(collapsed
                  ? { border: isActive ? '1px solid rgba(99,102,241,0.3)' : '1px solid transparent' }
                  : { borderLeft: isActive ? '4px solid #6366F1' : '4px solid transparent' }
                ),
              }}
            >
              <span style={{ color: isActive ? '#6366F1' : '#9CA3AF', fontSize: '16px' }}>
                {item.icon}
              </span>
              {!collapsed && item.label}
            </button>
          )
        })}
      </nav>

      {/* User profile */}
      <div
        style={{
          borderTop: '1px solid #1F2937',
          padding: collapsed ? '16px 8px' : '16px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: collapsed ? 'center' : 'stretch',
          gap: '10px',
        }}
      >
        {/* Avatar row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: collapsed ? 0 : '12px',
            justifyContent: collapsed ? 'center' : 'flex-start',
          }}
        >
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: '#6366F1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              fontSize: '11px',
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            {initials}
          </div>
          {!collapsed && (
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ color: '#F9FAFB', fontSize: '14px', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {profile?.name || 'User'}
              </p>
              <p style={{ color: '#9CA3AF', fontSize: '12px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {role?.replace('_', ' ')}
              </p>
            </div>
          )}
        </div>

        {/* Sign out */}
        <button
          onClick={handleLogout}
          title={collapsed ? 'Sign Out' : undefined}
          style={{
            width: collapsed ? '32px' : '100%',
            height: collapsed ? '32px' : 'auto',
            padding: collapsed ? 0 : '8px 12px',
            borderRadius: '8px',
            backgroundColor: 'rgba(239,68,68,0.1)',
            border: '1px solid rgba(239,68,68,0.3)',
            color: '#F87171',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background-color 0.15s, color 0.15s, transform 0.15s',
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
          {collapsed ? '⏻' : 'Sign Out'}
        </button>
      </div>
    </div>
  )
}

export default Sidebar
