import { getWeekData, getMonthData, getSocialCapacity } from '../store'

export default function Stats() {
  const week = getWeekData()
  const month = getMonthData()
  const capacity = getSocialCapacity()

  const weekDrains = week.reduce((s, d) => s + d.log.filter(l => l.amount < 0).length, 0)
  const weekRecharges = week.reduce((s, d) => s + d.log.filter(l => l.amount > 0).length, 0)

  // Find most draining activity
  const drainCounts: Record<string, { name: string; count: number; total: number }> = {}
  month.forEach(d => d.log.filter(l => l.amount < 0).forEach(l => {
    if (!drainCounts[l.activityName]) drainCounts[l.activityName] = { name: l.activityName, count: 0, total: 0 }
    drainCounts[l.activityName].count++
    drainCounts[l.activityName].total += Math.abs(l.amount)
  }))
  const topDrain = Object.values(drainCounts).sort((a, b) => b.total - a.total)[0]

  return (
    <div className="fade-in" style={{ padding: '12px 0' }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Your Patterns</h2>

      {/* Capacity Score */}
      <div style={{
        background: 'var(--surface)',
        borderRadius: 'var(--radius)',
        padding: 20,
        boxShadow: 'var(--shadow)',
        textAlign: 'center',
        marginBottom: 16,
      }}>
        <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 4 }}>Social Capacity Score</div>
        <div style={{
          fontFamily: 'var(--mono)',
          fontSize: 48,
          fontWeight: 700,
          color: capacity > 60 ? 'var(--green)' : capacity > 30 ? 'var(--amber)' : 'var(--red)',
        }}>{capacity}%</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
          Based on your 7-day average
        </div>
      </div>

      {/* Week Chart */}
      <div style={{
        background: 'var(--surface)',
        borderRadius: 'var(--radius)',
        padding: 20,
        boxShadow: 'var(--shadow)',
        marginBottom: 16,
      }}>
        <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 12 }}>Last 7 Days</div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 120 }}>
          {week.map(d => {
            const dayName = new Date(d.date + 'T12:00:00').toLocaleDateString([], { weekday: 'short' })
            const hasData = d.log.length > 0
            const barColor = d.currentLevel > 60 ? 'var(--green)' : d.currentLevel > 30 ? 'var(--amber)' : 'var(--red)'
            return (
              <div key={d.date} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div style={{
                  fontFamily: 'var(--mono)',
                  fontSize: 10,
                  color: 'var(--text-muted)',
                }}>{hasData ? d.currentLevel + '%' : '—'}</div>
                <div style={{
                  width: '100%',
                  height: hasData ? `${d.currentLevel}%` : '4px',
                  background: hasData ? barColor : 'var(--text-muted)',
                  borderRadius: 6,
                  opacity: hasData ? 1 : 0.2,
                  transition: 'height 0.3s ease',
                  minHeight: 4,
                }} />
                <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>{dayName}</div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Quick Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
        <StatCard label="Drains this week" value={weekDrains.toString()} emoji="⚡" />
        <StatCard label="Recharges this week" value={weekRecharges.toString()} emoji="🌿" />
      </div>

      {topDrain && (
        <div style={{
          background: 'var(--surface)',
          borderRadius: 'var(--radius)',
          padding: 16,
          boxShadow: 'var(--shadow)',
        }}>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 4 }}>Biggest Energy Drain (30 days)</div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>{topDrain.name}</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            {topDrain.count} times · {topDrain.total}% total drain
          </div>
        </div>
      )}
    </div>
  )
}

function StatCard({ label, value, emoji }: { label: string; value: string; emoji: string }) {
  return (
    <div style={{
      background: 'var(--surface)',
      borderRadius: 'var(--radius)',
      padding: 16,
      boxShadow: 'var(--shadow)',
      textAlign: 'center',
    }}>
      <div style={{ fontSize: 24, marginBottom: 4 }}>{emoji}</div>
      <div style={{ fontFamily: 'var(--mono)', fontSize: 28, fontWeight: 700 }}>{value}</div>
      <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>{label}</div>
    </div>
  )
}
