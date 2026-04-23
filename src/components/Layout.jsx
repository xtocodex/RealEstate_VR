import { useState } from 'react'
import Sidebar from './Sidebar'

function Layout({ children }) {
  const [activePage, setActivePage] = useState('Dashboard')

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: '#030712' }}>
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div className="flex-1 min-h-screen p-8" style={{ marginLeft: '240px', backgroundColor: '#030712' }}>
        {typeof children === 'function'
          ? children({ activePage, setActivePage })
          : children}
      </div>
    </div>
  )
}

export default Layout