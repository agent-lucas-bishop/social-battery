import { useMemo } from 'react'

interface Props {
  level: number
  animating: boolean
}

export default function Battery({ level, animating }: Props) {
  const color = useMemo(() => {
    if (level > 60) return { main: '#7a9e7e', light: '#a8d5a2', glow: 'rgba(122,158,126,0.3)' }
    if (level > 30) return { main: '#d4a84b', light: '#f0d48a', glow: 'rgba(212,168,75,0.3)' }
    return { main: '#c4625a', light: '#e8928a', glow: 'rgba(196,98,90,0.3)' }
  }, [level])

  const label = level > 60 ? 'Feeling good ✨' : level > 30 ? 'Getting tired 😮‍💨' : level > 10 ? 'Running low 🫠' : 'Empty 💀'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px 0' }}>
      {/* Battery SVG */}
      <div style={{
        position: 'relative',
        width: 180,
        height: 260,
        animation: animating ? 'pulse 0.6s ease' : undefined,
      }}>
        <svg viewBox="0 0 180 260" width="180" height="260">
          {/* Battery cap */}
          <rect x="60" y="4" width="60" height="20" rx="8" fill={color.main} opacity="0.6" />
          {/* Battery body */}
          <rect x="24" y="24" width="132" height="220" rx="20" fill="var(--surface)" stroke={color.main} strokeWidth="4" />
          {/* Fill */}
          <defs>
            <clipPath id="batteryClip">
              <rect x="32" y="32" width="116" height="204" rx="14" />
            </clipPath>
            <linearGradient id="fillGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color.light} />
              <stop offset="100%" stopColor={color.main} />
            </linearGradient>
          </defs>
          <rect
            x="32"
            y={32 + 204 * (1 - level / 100)}
            width="116"
            height={204 * (level / 100)}
            rx="0"
            fill="url(#fillGrad)"
            clipPath="url(#batteryClip)"
            style={{ transition: 'y 0.6s ease, height 0.6s ease' }}
          />
          {/* Shine */}
          <rect x="42" y="40" width="20" height="180" rx="10" fill="white" opacity="0.08" />
          {/* Level markers */}
          {[25, 50, 75].map(m => (
            <line key={m} x1="32" y1={32 + 204 * (1 - m / 100)} x2="148" y2={32 + 204 * (1 - m / 100)} stroke={color.main} strokeWidth="1" opacity="0.2" strokeDasharray="4 4" />
          ))}
        </svg>

        {/* Smoke effect when very low */}
        {level <= 10 && (
          <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)' }}>
            {[0, 1, 2].map(i => (
              <div key={i} style={{
                position: 'absolute',
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: 'var(--text-muted)',
                opacity: 0.4,
                left: (i - 1) * 16,
                animation: `smoke 1.5s ease-out infinite`,
                animationDelay: `${i * 0.3}s`,
              }} />
            ))}
          </div>
        )}

        {/* Spark effect when critical */}
        {level <= 5 && (
          <div style={{ position: 'absolute', top: '70%', left: '50%' }}>
            {[0, 1, 2, 3].map(i => {
              const angle = (i / 4) * Math.PI * 2
              return (
                <div key={i} style={{
                  position: 'absolute',
                  width: 4,
                  height: 4,
                  borderRadius: '50%',
                  background: '#f0d48a',
                  '--sx': `${Math.cos(angle) * 20}px`,
                  '--sy': `${Math.sin(angle) * 20}px`,
                  animation: `spark 0.8s ease-out infinite`,
                  animationDelay: `${i * 0.2}s`,
                } as React.CSSProperties} />
              )
            })}
          </div>
        )}

        {/* Glow */}
        <div style={{
          position: 'absolute',
          bottom: 24,
          left: 24,
          right: 24,
          height: `${Math.max(10, level * 2)}px`,
          background: color.glow,
          borderRadius: 20,
          filter: 'blur(20px)',
          transition: 'height 0.6s ease, background 0.6s ease',
          pointerEvents: 'none',
        }} />
      </div>

      {/* Percentage */}
      <div style={{
        fontFamily: 'var(--mono)',
        fontSize: 48,
        fontWeight: 700,
        color: color.main,
        transition: 'color 0.6s ease',
        marginTop: 8,
      }}>
        {level}%
      </div>

      <div style={{
        fontSize: 16,
        color: 'var(--text-muted)',
        fontWeight: 600,
      }}>
        {label}
      </div>
    </div>
  )
}
