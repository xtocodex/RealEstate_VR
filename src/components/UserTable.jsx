function UserTable({ columns, data = [], onDelete, onAdd, addLabel }) {
  return (
    <div
      style={{
        backgroundColor: '#111827',
        border: '1px solid #1F2937',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow:
          '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)',
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between"
        style={{ padding: '20px 24px', borderBottom: '1px solid #1F2937' }}
      >
        <h2 style={{ color: '#F9FAFB', fontSize: '16px', fontWeight: 600 }}>
          {addLabel} List
          <span
            style={{
              marginLeft: '10px',
              backgroundColor: 'rgba(99,102,241,0.1)',
              color: '#6366F1',
              fontSize: '12px',
              fontWeight: 600,
              padding: '2px 10px',
              borderRadius: '9999px',
              border: '1px solid rgba(99,102,241,0.2)',
            }}
          >
            {data.length}
          </span>
        </h2>

        {onAdd && (
          <button
            onClick={onAdd}
            style={{
              backgroundColor: '#6366F1',
              color: '#FFFFFF',
              fontSize: '13px',
              fontWeight: 700,
              padding: '8px 16px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              transition: 'background-color 0.15s',
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = '#4F46E5')
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = '#6366F1')
            }
          >
            + Add {addLabel}
          </button>
        )}
      </div>

      {/* Column headers */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: onDelete ? `repeat(${columns.length}, 1fr) 80px` : `repeat(${columns.length}, 1fr)`,
          padding: '0 24px',
          borderBottom: '1px solid #1F2937',
        }}
      >
        {columns.map((col) => (
          <div
            key={col}
            style={{
              padding: '12px 0',
              color: '#9CA3AF',
              fontSize: '12px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            {col}
          </div>
        ))}
        {onDelete && (
          <div
            style={{
              padding: '12px 0',
              color: '#9CA3AF',
              fontSize: '12px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              textAlign: 'right',
            }}
          >
            Actions
          </div>
        )}
      </div>

      {/* Rows */}
      {data.length === 0 ? (
        <div
          style={{
            padding: '48px 24px',
            textAlign: 'center',
            color: '#9CA3AF',
            fontSize: '14px',
          }}
        >
          No records found
        </div>
      ) : (
        data.map((row, index) => (
          <div
            key={index}
            style={{
              display: 'grid',
              gridTemplateColumns: onDelete ? `repeat(${columns.length}, 1fr) 80px` : `repeat(${columns.length}, 1fr)`,
              padding: '0 24px',
              borderBottom:
                index < data.length - 1 ? '1px solid #1F2937' : 'none',
              height: '56px',
              alignItems: 'center',
              backgroundColor: '#111827',
              transition: 'background-color 0.15s',
              cursor: 'default',
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = '#1E293B')
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = '#111827')
            }
          >
            
         {columns.map((col) => {
            const columnKeyMap = {
            'Name': 'name',
            'Email': 'email',
            'Type': 'type',
            'Company': 'company_name',
            'Phone': 'phone',
            'Address': 'address',
            'Role': 'role',
            'Phone Number': 'phoneNumber',
            'BHK': 'bhk',
            'Building': 'building',
            'Total Sessions': 'totalSessions',
            'Created At': 'createdAt',
          }
          const key = columnKeyMap[col] || col.toLowerCase()
            return (
              <div
                key={col}
                style={{
                  color: '#F9FAFB',
                  fontSize: '14px',
                fontWeight: 500,
                 }}
    >
      {row[key] || '—'}
    </div>
  )
})}

            {onDelete && (
              <div style={{ textAlign: 'right' }}>
                <button
                  onClick={() => onDelete(row)}
                  style={{
                    backgroundColor: 'transparent',
                    border: 'none',
                    color: '#9CA3AF',
                    cursor: 'pointer',
                    fontSize: '14px',
                    padding: '4px 8px',
                    borderRadius: '6px',
                    transition: 'color 0.15s, background-color 0.15s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#F87171';
                    e.currentTarget.style.backgroundColor = 'rgba(239,68,68,0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#9CA3AF';
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default UserTable;