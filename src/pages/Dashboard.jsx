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
  const [data, setData] = useState({
    builders: [],
    salesManagers: [],
    members: []
  })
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
        setData({
          builders: [],
          salesManagers: smsResult.users,
          members
        })
      } else if (role === 'sales_manager') {
        const memsResult = await getMembersBySalesManager(profile.email)
        setData({
          builders: [],
          salesManagers: [],
          members: memsResult.users
        })
      }
    } catch (err) {
      setError('Failed to load data. Please refresh.')
    }
    setLoading(false)
  }

  function getCreateRole() {
    if (role === 'admin') return 'builder'
    if (role === 'builder') return 'sales_manager'
    if (role === 'sales_manager') return 'member'
    return ''
  }

  async function handleCreate(formData) {
    const { error } = await createUser({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      type: formData.type,
      role: getCreateRole(),
      createdBy: profile.email
    })
    if (error) {
      alert(error)
      return
    }
    fetchData()
  }

  async function handleDelete(row) {
    const confirm = window.confirm(`Delete ${row.name || row.email}? This cannot be undone.`)
    if (!confirm) return
    const deleteRole = getCreateRole()
    const { error } = await deleteUser(deleteRole, row.docId)
    if (error) {
      alert(error)
      return
    }
    fetchData()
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

  function getTableData() {
    if (role === 'admin') return {
      columns: ['Name', 'Email', 'Type'],
      rows: data.builders,
      addLabel: 'Builder'
    }
    if (role === 'builder') return {
      columns: ['Name', 'Email', 'Type'],
      rows: data.salesManagers,
      addLabel: 'Sales Manager'
    }
    if (role === 'sales_manager') return {
      columns: ['Name', 'Email', 'Type'],
      rows: data.members,
      addLabel: 'Member'
    }
    return { columns: [], rows: [], addLabel: '' }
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

  const stats = getStats()
  const tableData = getTableData()

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800 capitalize">
          {role?.replace('_', ' ')} Dashboard
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Welcome back, {profile?.name || profile?.email}!
        </p>
      </div>

      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat) => (
          <StatsCard key={stat.label} {...stat} />
        ))}
      </div>

      <UserTable
        columns={tableData.columns}
        data={tableData.rows}
        onDelete={handleDelete}
        onAdd={() => setModalOpen(true)}
        addLabel={tableData.addLabel}
      />

      <CreateUserModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleCreate}
        role={tableData.addLabel}
      />
    </Layout>
  )
}

export default Dashboard