import { useState } from 'react'
import Sidebar from './Sidebar'

function Layout({ children }) {
  const [activePage, setActivePage] = useState('Dashboard')

  return (
    <div className="flex">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div className="ml-64 flex-1 min-h-screen bg-gray-100 p-8">
        {typeof children === 'function'
          ? children({ activePage, setActivePage })
          : children}
      </div>
    </div>
  )
}

export default Layout