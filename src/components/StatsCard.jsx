const iconColors = {
  blue: '#6366F1',
  green: '#10B981',
  purple: '#A855F7',
  orange: '#F59E0B',
}

const iconBg = {
  blue: 'rgba(99,102,241,0.1)',
  green: 'rgba(16,185,129,0.1)',
  purple: 'rgba(168,85,247,0.1)',
  orange: 'rgba(245,158,11,0.1)',
}

function StatsCard({ label, value, icon, color = 'blue' }) {
  return (
    <div
      style={{
        backgroundColor: '#111827',
        border: '1px solid #1F2937',
        borderRadius: '12px',
        padding: '24px',
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '16px',
      }}
    >
      <div
        style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          backgroundColor: iconBg[color] || iconBg.blue,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '18px',
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div>
        <p style={{ color: '#9CA3AF', fontSize: '14px', fontWeight: 500, marginBottom: '4px' }}>
          {label}
        </p>
        <p style={{ color: '#F9FAFB', fontSize: '24px', fontWeight: 700, lineHeight: 1 }}>
          {value}
        </p>
      </div>
    </div>
  )
}

export default StatsCard