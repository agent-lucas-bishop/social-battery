import { useMemo } from 'react'
import { rechargesSuggestions } from '../data'

export default function SuggestedRecharges() {
  const suggestions = useMemo(() => {
    const shuffled = [...rechargesSuggestions].sort(() => Math.random() - 0.5)
    return shuffled.slice(0, 3)
  }, [])

  return (
    <div style={{
      background: 'var(--surface)',
      borderRadius: 'var(--radius)',
      padding: 16,
      margin: '12px 0',
      boxShadow: 'var(--shadow)',
      borderLeft: '4px solid var(--amber)',
    }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--amber)', marginBottom: 8 }}>
        💡 Recharge Suggestions
      </div>
      {suggestions.map((s, i) => (
        <div key={i} style={{ fontSize: 13, color: 'var(--text)', padding: '4px 0' }}>
          {s}
        </div>
      ))}
    </div>
  )
}
