import { useState, useEffect, useCallback } from 'react'
import type { Tab } from './types'
import { getToday, logActivity, undoLast, getAllActivities, getSocialCapacity } from './store'
import Battery from './components/Battery'
import ActivityButtons from './components/ActivityButtons'
import DailyLog from './components/DailyLog'
import Stats from './components/Stats'
import AddCustom from './components/AddCustom'
import ShareButton from './components/ShareButton'
import SuggestedRecharges from './components/SuggestedRecharges'
import TabBar from './components/TabBar'

export default function App() {
  const [day, setDay] = useState(getToday())
  const [tab, setTab] = useState<Tab>('battery')
  const [showCustom, setShowCustom] = useState(false)
  const [animating, setAnimating] = useState(false)
  const capacity = getSocialCapacity()

  // Evening mode
  useEffect(() => {
    const hour = new Date().getHours()
    if (hour >= 20 || hour < 6) {
      document.body.classList.add('evening')
    } else {
      document.body.classList.remove('evening')
    }
  }, [])

  const handleActivity = useCallback((activity: Parameters<typeof logActivity>[0]) => {
    setAnimating(true)
    const updated = logActivity(activity)
    setDay({ ...updated })
    setTimeout(() => setAnimating(false), 600)
  }, [])

  const handleUndo = useCallback(() => {
    const updated = undoLast()
    if (updated) setDay({ ...updated })
  }, [])

  const { drains, recharges } = getAllActivities()

  return (
    <>
      <header style={{
        textAlign: 'center',
        padding: '12px 0 8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
      }}>
        <span style={{ fontSize: 28 }}>🔋</span>
        <h1 style={{
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: '-0.5px',
        }}>Social Battery</h1>
      </header>

      {tab === 'battery' && (
        <div className="fade-in">
          <Battery level={day.currentLevel} animating={animating} />
          
          <div style={{
            textAlign: 'center',
            margin: '8px 0 4px',
            fontSize: 13,
            color: 'var(--text-muted)',
            fontFamily: 'var(--mono)',
          }}>
            Social Capacity Score: {capacity}%
          </div>

          {day.currentLevel <= 25 && <SuggestedRecharges />}

          <div style={{ display: 'flex', gap: 8, margin: '16px 0 8px', alignItems: 'center' }}>
            <ShareButton level={day.currentLevel} />
            {day.log.length > 0 && (
              <button onClick={handleUndo} style={{
                flex: 1,
                padding: '10px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--surface)',
                color: 'var(--text-muted)',
                fontSize: 13,
                fontWeight: 600,
                boxShadow: 'var(--shadow)',
              }}>↩ Undo</button>
            )}
          </div>

          <ActivityButtons
            title="⚡ Energy Drains"
            activities={drains}
            onSelect={handleActivity}
            color="var(--red)"
          />
          <ActivityButtons
            title="🌿 Recharge"
            activities={recharges}
            onSelect={handleActivity}
            color="var(--green)"
          />

          <button onClick={() => setShowCustom(true)} style={{
            width: '100%',
            padding: '12px',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--surface)',
            color: 'var(--text)',
            fontSize: 14,
            fontWeight: 600,
            marginTop: 12,
            boxShadow: 'var(--shadow)',
          }}>+ Add Custom Activity</button>

          {showCustom && <AddCustom onClose={() => setShowCustom(false)} />}
        </div>
      )}

      {tab === 'log' && <DailyLog log={day.log} />}
      {tab === 'stats' && <Stats />}

      <TabBar current={tab} onChange={setTab} />
    </>
  )
}
