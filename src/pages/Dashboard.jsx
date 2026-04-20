import { useState } from 'react'
import Layout from '../components/Layout'
import StatsCard from '../components/StatsCard'
import UserTable from '../components/UserTable'
import CreateUserModal from '../components/CreateUserModal'
import { useAuth } from '../context/AuthContext'

// Dummy data per role
const dummyData = {
  admin: {
    stats: [
      { label: 'Total Builders', value: 5, icon: '🏗️', color: 'blue' },
      { label: 'Total Sales Managers', value: 18, icon: '👥', color: 'green' },
      { label: 'Total Members', value: 74, icon: '👤', color: 'purple' },
    ],
    table: {
      columns: ['Name', 'Email', 'Created'],
      data: [
        { name: 'Builder One', email: 'b1@test.com', created: '2024-01-10' },
        { name: 'Builder Two', email: 'b2@test.com', created: '2024-02-15' },
      ],
      addLabel: 'Builder',
    }
  },
  builder: {
    stats: [
      { label: 'Total Sales Managers', value: 6, icon: '👥', color: 'green' },
      { label: 'Total Members', value: 24, icon: '👤', color: 'purple' },
    ],
    table: {
      columns: ['Name', 'Email', 'Created'],
      data: [
        { name: 'Sales Manager One', email: 'sm1@test.com', created: '2024-03-01' },
      ],
      addLabel: 'Sales Manager',
    }
  },
  sales_manager: {
    stats: [
      { label: 'Total Members', value: 12, icon: '👤', color: 'purple' },
    ],
    table: {
      columns: ['Name', 'Email', 'Created'],
      data: [
        { name: 'Member One', email: 'm1@test.com', created: '2024-04-01' },
        { name: 'Member Two', email: 'm2@test.com', created: '2024-04-05' },
      ],
      addLabel: 'Member',
    }
  }
}

function Dashboard() {
  const { role } = useAuth()
  const [modalOpen, setModalOpen] = useState(false)

  const currentRole = role || 'admin' // fallback for testing
  const data = dummyData[currentRole]

  const handleCreate = (formData) => {
    console.log('Create user:', formData)
    // Firebase logic will go here later
  }

  const handleDelete = (row) => {
    console.log('Delete user:', row)
    // Firebase logic will go here later
  }

  return (
    <Layout>
      {/* Page title */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800 capitalize">
          {currentRole.replace('_', ' ')} Dashboard
        </h1>
        <p className="text-gray-500 text-sm mt-1">Welcome back! Here's your overview.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {data.stats.map((stat) => (
          <StatsCard key={stat.label} {...stat} />
        ))}
      </div>

      {/* User Table */}
      <UserTable
        columns={data.table.columns}
        data={data.table.data}
        onDelete={handleDelete}
        onAdd={() => setModalOpen(true)}
        addLabel={data.table.addLabel}
      />

      {/* Create Modal */}
      <CreateUserModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleCreate}
        role={data.table.addLabel}
      />
    </Layout>
  )
}

export default Dashboard





