import type { Tab } from '../types'

interface Props {
  current: Tab
  onChange: (t: Tab) => void
}

const tabs: { id: Tab; label: string; emoji: string }[] = [
  { id: 'battery', label: 'Battery', emoji: '🔋' },
  { id: 'log', label: 'Log', emoji: '📝' },
  { id: 'stats', label: 'Stats', emoji: '📊' },
]

export default function TabBar({ current, onChange }: Props) {
  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      background: 'var(--surface)',
      borderTop: '1px solid rgba(0,0,0,0.08)',
      display: 'flex',
      justifyContent: 'center',
      padding: '8px 0 env(safe-area-inset-bottom, 8px)',
      zIndex: 50,
    }}>
      <div style={{ display: 'flex', maxWidth: 480, width: '100%' }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => onChange(t.id)} style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2,
            padding: '8px 0',
            background: 'none',
            color: current === t.id ? 'var(--accent)' : 'var(--text-muted)',
            fontSize: 11,
            fontWeight: current === t.id ? 700 : 500,
            transition: 'color 0.2s',
          }}>
            <span style={{ fontSize: 20 }}>{t.emoji}</span>
            {t.label}
          </button>
        ))}
      </div>
    </nav>
  )
}
