import type { LogEntry } from '../types'

interface Props {
  log: LogEntry[]
}

export default function DailyLog({ log }: Props) {
  if (log.length === 0) {
    return (
      <div className="fade-in" style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>📝</div>
        <p style={{ fontSize: 16, fontWeight: 600 }}>No activities logged today</p>
        <p style={{ fontSize: 13, marginTop: 4 }}>Tap a drain or recharge button to start tracking</p>
      </div>
    )
  }

  return (
    <div className="fade-in" style={{ padding: '12px 0' }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Today's Timeline</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {[...log].reverse().map(entry => {
          const time = new Date(entry.timestamp)
          const timeStr = time.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
          const isDrain = entry.amount < 0
          return (
            <div key={entry.id} style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 14px',
              background: 'var(--surface)',
              borderRadius: 'var(--radius-sm)',
              boxShadow: 'var(--shadow)',
            }}>
              <span style={{ fontSize: 24 }}>{entry.emoji}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{entry.activityName}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{timeStr}</div>
              </div>
              <div style={{
                fontFamily: 'var(--mono)',
                fontSize: 14,
                fontWeight: 700,
                color: isDrain ? 'var(--red)' : 'var(--green)',
              }}>
                {entry.amount > 0 ? '+' : ''}{entry.amount}%
              </div>
              <div style={{
                fontFamily: 'var(--mono)',
                fontSize: 12,
                color: 'var(--text-muted)',
                minWidth: 36,
                textAlign: 'right',
              }}>
                → {entry.batteryAfter}%
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
