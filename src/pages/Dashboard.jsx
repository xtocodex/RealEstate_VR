import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import StatsCard from '../components/StatsCard'
import UserTable from '../components/UserTable'
import CreateUserModal from '../components/CreateUserModal'
import { useAuth } from '../context/AuthContext'
import {
  getAllUsersUnderAdmin,
  getSalesManagersByBuilder,
  getMembersBySalesManager,
  getPlayers
} from '../firebase/userService'
import { createUser, deleteUser } from '../firebase/authService'

function Dashboard() {
  const { role, profile } = useAuth()
  const [modalOpen, setModalOpen] = useState(false)
  const [modalTargetRole, setModalTargetRole] = useState('')
  const [data, setData] = useState({
    builders: [],
    salesManagers: [],
    members: [],
    players: [] // ✅ exists
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!profile || !role) return
    fetchData()
    fetchPlayersData()
  }, [profile, role])

  // ✅ Fetch Players
  async function fetchPlayersData() {
    const result = await getPlayers()
    if (!result.error) {
      setData(prev => ({ ...prev, players: result.players }))
    }
  }

  // ✅ FIXED FUNCTION (preserve players)
  async function fetchData() {
    setLoading(true)
    setError('')
    try {
      const createdBy = profile.company_name
        ? `${profile.email} | ${profile.company_name}`
        : profile.email

      if (role === 'admin') {
        const result = await getAllUsersUnderAdmin(createdBy)

        setData(prev => ({
          ...prev,
          builders: result.builders,
          salesManagers: result.salesManagers,
          members: result.members
        }))

      } else if (role === 'builder') {
        const smsResult = await getSalesManagersByBuilder(createdBy)

        const memberGroups = await Promise.all(smsResult.users.map(sm => {
          const smCreatedBy = sm.company_name
            ? `${sm.email} | ${sm.company_name}`
            : sm.email

          return getMembersBySalesManager(smCreatedBy)
        }))
        const members = memberGroups.flatMap(result => result.users)

        setData(prev => ({
          ...prev,
          builders: [],
          salesManagers: smsResult.users,
          members
        }))

      } else if (role === 'sales_manager') {
        const memsResult = await getMembersBySalesManager(createdBy)

        setData(prev => ({
          ...prev,
          builders: [],
          salesManagers: [],
          members: memsResult.users
        }))
      }

    } catch (err) {
      setError('Failed to load data. Please refresh.')
    }
    setLoading(false)
  }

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
      case 'Players':
        return {
          rows: data.players,
          addLabel: 'Player',
          createRole: '',
          deleteRole: '',
          canAdd: false,
        }
      default:
        if (role === 'admin') return {
          rows: data.builders,
          addLabel: 'Builder',
          createRole: 'builder',
          deleteRole: 'builder',
          canAdd: true
        }
        if (role === 'builder') return {
          rows: data.salesManagers,
          addLabel: 'Sales Manager',
          createRole: 'sales_manager',
          deleteRole: 'sales_manager',
          canAdd: true
        }
        if (role === 'sales_manager') return {
          rows: data.members,
          addLabel: 'Member',
          createRole: 'member',
          deleteRole: 'member',
          canAdd: true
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
    const createdBy = profile.company_name
      ? `${profile.email} | ${profile.company_name}`
      : profile.email

    const { error } = await createUser({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      type: formData.type,
      role: modalTargetRole,
      createdBy,
      companyName: formData.companyName,
      address: formData.address,
      phone: formData.phone
    })

    if (error) {
      alert(error)
      return
    }

    setModalOpen(false)
    fetchData()
  }

  async function handleDelete(row, deleteRole) {
    const confirmed = window.confirm(`Delete ${row.name || row.email}? This cannot be undone.`)
    if (!confirmed) return

    const { error } = await deleteUser(deleteRole, row.docId)
    if (error) {
      alert(error)
      return
    }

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
      <div style={{ minHeight: '100vh', backgroundColor: '#030712', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '3px solid #1F2937',
            borderTopColor: '#6366F1',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite',
            margin: '0 auto',
          }} />
          <p style={{ color: '#9CA3AF', fontSize: '14px', marginTop: '12px' }}>
            Loading dashboard...
          </p>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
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
            <div style={{ marginBottom: '32px' }}>
              <h1 style={{
                color: '#F9FAFB',
                fontSize: '30px',
                fontWeight: 700,
                lineHeight: '36px',
                marginBottom: '6px'
              }}>
                {activePage === 'Dashboard'
                  ? `${formatRoleLabel(role)} Dashboard`
                  : activePage}
              </h1>
              <p style={{ color: '#9CA3AF', fontSize: '14px' }}>
                {isDashboardHome
                  ? `Welcome, ${profile?.name || profile?.email}!`
                  : `Manage all ${activePage.toLowerCase()} in your network`}
              </p>
            </div>

            {error && (
              <div style={{
                marginBottom: '24px',
                backgroundColor: 'rgba(239,68,68,0.1)',
                border: '1px solid rgba(239,68,68,0.3)',
                color: '#F87171',
                fontSize: '14px',
                padding: '12px 16px',
                borderRadius: '8px',
              }}>
                {error}
              </div>
            )}

            {isDashboardHome && (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '24px',
                marginBottom: '48px'
              }}>
                {getStats().map(stat => (
                  <StatsCard key={stat.label} {...stat} />
                ))}
              </div>
            )}

            {/* Dynamic columns for Players */}
            <UserTable
              columns={
                activePage === 'Players'
                  ? ['Name', 'Phone Number', 'BHK', 'Building', 'Total Sessions', 'Created At']
                  : ['Name', 'Email', 'Type']
              }
              data={section.rows}
              onDelete={section.deleteRole ? (row) => handleDelete(row, section.deleteRole) : null}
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
