import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

const navItems = {
  admin: [
    { label: 'Dashboard', icon: '📊' },
    { label: 'Builders', icon: '🏗️' },
    { label: 'Sales Managers', icon: '👥' },
    { label: 'Members', icon: '👤' },
  ],
  builder: [
    { label: 'Dashboard', icon: '📊' },
    { label: 'Sales Managers', icon: '👥' },
    { label: 'Members', icon: '👤' },
  ],
  sales_manager: [
    { label: 'Dashboard', icon: '📊' },
    { label: 'Members', icon: '👤' },
  ],
}

function Sidebar({ activePage, setActivePage }) {
  const { role, user } = useAuth()
  const items = navItems[role] || []

  return (
    <div className="h-screen w-64 bg-gray-900 text-white flex flex-col fixed left-0 top-0">
      
      {/* Logo */}
      <div className="p-6 border-b border-gray-700">
        <h1 className="text-xl font-bold text-white">RealEstate Dashboard</h1>
        <p className="text-xs text-gray-400 mt-1 capitalize">{role?.replace('_', ' ')}</p>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 p-4 space-y-1">
        {items.map((item) => (
          <button
            key={item.label}
            onClick={() => setActivePage(item.label)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition
              ${activePage === item.label
                ? 'bg-blue-600 text-white'
                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* User info + logout */}
      <div className="p-4 border-t border-gray-700">
        <p className="text-xs text-gray-400 truncate mb-2">{user?.email || 'user@example.com'}</p>
        <button className="w-full bg-red-600 hover:bg-red-700 text-white text-sm py-2 rounded-lg transition">
          Sign Out
        </button>
      </div>

    </div>
  )
}

export default Sidebar