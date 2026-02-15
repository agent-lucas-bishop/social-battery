import type { Activity } from '../types'

interface Props {
  title: string
  activities: Activity[]
  onSelect: (a: Activity) => void
  color: string
}

export default function ActivityButtons({ title, activities, onSelect, color }: Props) {
  return (
    <div style={{ marginTop: 16 }}>
      <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 8, color: 'var(--text-muted)' }}>{title}</h3>
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 8,
      }}>
        {activities.map(a => (
          <button
            key={a.id}
            onClick={() => onSelect(a)}
            style={{
              padding: '8px 14px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--surface)',
              boxShadow: 'var(--shadow)',
              fontSize: 13,
              fontWeight: 600,
              color: 'var(--text)',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              transition: 'transform 0.15s, box-shadow 0.15s',
            }}
            onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.95)')}
            onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
          >
            <span>{a.emoji}</span>
            <span>{a.name}</span>
            <span style={{
              fontFamily: 'var(--mono)',
              fontSize: 11,
              color,
              fontWeight: 700,
            }}>{a.amount > 0 ? '+' : ''}{a.amount}%</span>
          </button>
        ))}
      </div>
    </div>
  )
}
