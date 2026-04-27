import { useState } from 'react'
import Sidebar from './Sidebar'

function Layout({ children }) {
  const [activePage, setActivePage] = useState('Dashboard')
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: '#030712' }}>
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        collapsed={collapsed}
        onToggle={() => setCollapsed(c => !c)}
      />
      <div
        className="flex-1 min-h-screen p-8"
        style={{
          marginLeft: collapsed ? '64px' : '240px',
          backgroundColor: '#030712',
          transition: 'margin-left 0.25s ease',
        }}
      >
        {typeof children === 'function'
          ? children({ activePage, setActivePage })
          : children}
      </div>
    </div>
  )
}

export default Layout