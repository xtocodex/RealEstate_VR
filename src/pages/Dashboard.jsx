import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import StatsCard from '../components/StatsCard'
import UserTable from '../components/UserTable'
import CreateUserModal from '../components/CreateUserModal'
import { useAuth } from '../context/AuthContext'
import {
  getAllUsersUnderAdmin,
  getSalesManagersByBuilder,
  getMembersBySalesManager
} from '../firebase/userService'
import { createUser, deleteUser } from '../firebase/authService'

function Dashboard() {
  const { role, profile } = useAuth()
  const [modalOpen, setModalOpen] = useState(false)
  const [modalTargetRole, setModalTargetRole] = useState('')
  const [data, setData] = useState({ builders: [], salesManagers: [], members: [] })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!profile || !role) return
    fetchData()
  }, [profile, role])

  async function fetchData() {
    setLoading(true)
    setError('')
    try {
      if (role === 'admin') {
        const result = await getAllUsersUnderAdmin(profile.email)
        setData({
          builders: result.builders,
          salesManagers: result.salesManagers,
          members: result.members
        })
      } else if (role === 'builder') {
        const smsResult = await getSalesManagersByBuilder(profile.email)
        let members = []
        for (const sm of smsResult.users) {
          const memsResult = await getMembersBySalesManager(sm.email)
          members = [...members, ...memsResult.users]
        }
        setData({ builders: [], salesManagers: smsResult.users, members })
      } else if (role === 'sales_manager') {
        const memsResult = await getMembersBySalesManager(profile.email)
        setData({ builders: [], salesManagers: [], members: memsResult.users })
      }
    } catch (err) {
      setError('Failed to load data. Please refresh.')
    }
    setLoading(false)
  }

  // Maps a section label to { rows, addLabel, createRole, deleteRole }
  function getSectionConfig(activePage) {
    switch (activePage) {
      case 'Builders':
        return {
          rows: data.builders,
          addLabel: 'Builder',
          createRole: 'builder',
          deleteRole: 'builder',
          canAdd: role === 'admin',
        }
      case 'Sales Managers':
        return {
          rows: data.salesManagers,
          addLabel: 'Sales Manager',
          createRole: 'sales_manager',
          deleteRole: 'sales_manager',
          canAdd: role === 'admin' || role === 'builder',
        }
      case 'Members':
        return {
          rows: data.members,
          addLabel: 'Member',
          createRole: 'member',
          deleteRole: 'member',
          canAdd: role === 'admin' || role === 'builder' || role === 'sales_manager',
        }
      default:
        // 'Dashboard' — show immediate child table same as before
        if (role === 'admin') return {
          rows: data.builders, addLabel: 'Builder',
          createRole: 'builder', deleteRole: 'builder', canAdd: true
        }
        if (role === 'builder') return {
          rows: data.salesManagers, addLabel: 'Sales Manager',
          createRole: 'sales_manager', deleteRole: 'sales_manager', canAdd: true
        }
        if (role === 'sales_manager') return {
          rows: data.members, addLabel: 'Member',
          createRole: 'member', deleteRole: 'member', canAdd: true
        }
        return { rows: [], addLabel: '', createRole: '', deleteRole: '', canAdd: false }
    }
  }

  function getStats() {
    if (role === 'admin') return [
      { label: 'Total Builders', value: data.builders.length, icon: '🏗️', color: 'blue' },
      { label: 'Total Sales Managers', value: data.salesManagers.length, icon: '👥', color: 'green' },
      { label: 'Total Members', value: data.members.length, icon: '👤', color: 'purple' },
    ]
    if (role === 'builder') return [
      { label: 'Total Sales Managers', value: data.salesManagers.length, icon: '👥', color: 'green' },
      { label: 'Total Members', value: data.members.length, icon: '👤', color: 'purple' },
    ]
    if (role === 'sales_manager') return [
      { label: 'Total Members', value: data.members.length, icon: '👤', color: 'purple' },
    ]
    return []
  }

  async function handleCreate(formData) {
    const { error } = await createUser({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      type: formData.type,
      role: modalTargetRole,
      createdBy: profile.email
    })
    if (error) { alert(error); return }
    setModalOpen(false)
    fetchData()
  }

  async function handleDelete(row, deleteRole) {
    const confirmed = window.confirm(`Delete ${row.name || row.email}? This cannot be undone.`)
    if (!confirmed) return
    const { error } = await deleteUser(deleteRole, row.docId)
    if (error) { alert(error); return }
    fetchData()
  }

  function formatRoleLabel(value) {
    return value
      ?.split('_')
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-gray-500 text-sm mt-3">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <Layout>
      {({ activePage }) => {
        const section = getSectionConfig(activePage)
        const isDashboardHome = activePage === 'Dashboard'

        return (
          <>
            {/* Page header */}
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-gray-800">
                {activePage === 'Dashboard'
                  ? `${formatRoleLabel(role)} Dashboard`
                  : activePage}
              </h1>
              <p className="text-gray-500 text-sm mt-1">
                {isDashboardHome
                  ? `Welcome back, ${profile?.name || profile?.email}!`
                  : `Manage all ${activePage.toLowerCase()} in your network`}
              </p>
            </div>

            {error && (
              <div className="mb-6 bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            {/* Stats only on Dashboard home */}
            {isDashboardHome && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {getStats().map((stat) => (
                  <StatsCard key={stat.label} {...stat} />
                ))}
              </div>
            )}

            {/* Section table */}
            <UserTable
              columns={['Name', 'Email', 'Type']}
              data={section.rows}
              onDelete={(row) => handleDelete(row, section.deleteRole)}
              onAdd={section.canAdd ? () => {
                setModalTargetRole(section.createRole)
                setModalOpen(true)
              } : null}
              addLabel={section.addLabel}
            />

            <CreateUserModal
              isOpen={modalOpen}
              onClose={() => setModalOpen(false)}
              onSubmit={handleCreate}
              role={section.addLabel}
            />
          </>
        )
      }}
    </Layout>
  )
}

export default Dashboard
