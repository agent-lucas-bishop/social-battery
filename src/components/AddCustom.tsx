import { useState } from 'react'
import { saveCustomActivity } from '../store'

interface Props {
  onClose: () => void
}

export default function AddCustom({ onClose }: Props) {
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState<'drain' | 'recharge'>('drain')
  const [emoji, setEmoji] = useState('⚡')

  const handleSave = () => {
    if (!name || !amount) return
    const num = parseInt(amount)
    if (isNaN(num) || num <= 0) return
    saveCustomActivity({
      id: '',
      name,
      amount: type === 'drain' ? -num : num,
      emoji,
    })
    onClose()
  }

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'center',
      zIndex: 100,
    }} onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="fade-in" style={{
        background: 'var(--bg)',
        borderRadius: '20px 20px 0 0',
        padding: 24,
        width: '100%',
        maxWidth: 480,
      }}>
        <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Custom Activity</h3>

        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          {['drain', 'recharge'].map(t => (
            <button key={t} onClick={() => setType(t as 'drain' | 'recharge')} style={{
              flex: 1,
              padding: '10px',
              borderRadius: 'var(--radius-sm)',
              background: type === t ? (t === 'drain' ? 'var(--red)' : 'var(--green)') : 'var(--surface)',
              color: type === t ? 'white' : 'var(--text)',
              fontWeight: 700,
              fontSize: 14,
            }}>
              {t === 'drain' ? '⚡ Drain' : '🌿 Recharge'}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          <input
            value={emoji}
            onChange={e => setEmoji(e.target.value)}
            style={{
              width: 50,
              padding: '10px',
              borderRadius: 'var(--radius-sm)',
              border: '2px solid var(--text-muted)',
              background: 'var(--surface)',
              fontSize: 20,
              textAlign: 'center',
              color: 'var(--text)',
            }}
          />
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Activity name"
            style={{
              flex: 1,
              padding: '10px 14px',
              borderRadius: 'var(--radius-sm)',
              border: '2px solid var(--text-muted)',
              background: 'var(--surface)',
              fontSize: 14,
              color: 'var(--text)',
            }}
          />
        </div>

        <input
          type="number"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          placeholder="Energy % (e.g. 15)"
          min="1"
          max="100"
          style={{
            width: '100%',
            padding: '10px 14px',
            borderRadius: 'var(--radius-sm)',
            border: '2px solid var(--text-muted)',
            background: 'var(--surface)',
            fontSize: 14,
            marginBottom: 16,
            color: 'var(--text)',
          }}
        />

        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={onClose} style={{
            flex: 1,
            padding: '12px',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--surface)',
            color: 'var(--text)',
            fontWeight: 600,
            fontSize: 14,
          }}>Cancel</button>
          <button onClick={handleSave} style={{
            flex: 1,
            padding: '12px',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--accent)',
            color: 'white',
            fontWeight: 700,
            fontSize: 14,
          }}>Save</button>
        </div>
      </div>
    </div>
  )
}
