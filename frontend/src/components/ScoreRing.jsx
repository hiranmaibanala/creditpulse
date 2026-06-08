import { useEffect, useState } from 'react'

export default function ScoreRing({ score = 0, size = 200 }) {
  const [animated, setAnimated] = useState(0)

  useEffect(() => {
    const t = setTimeout(() => setAnimated(score), 200)
    return () => clearTimeout(t)
  }, [score])

  const color  = score >= 70 ? '#00FFB2' : score >= 40 ? '#FFB800' : '#FF6B35'
  const label  = score >= 70 ? 'LOW RISK' : score >= 40 ? 'MEDIUM RISK' : 'HIGH RISK'
  const R      = (size - 24) / 2
  const circ   = 2 * Math.PI * R
  const offset = circ - (animated / 100) * circ

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <div style={{ position: 'relative' }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          <circle cx={size/2} cy={size/2} r={R}
            fill="none" stroke="#1E1E2E" strokeWidth={10} />
          <circle cx={size/2} cy={size/2} r={R}
            fill="none" stroke={color} strokeWidth={10}
            strokeDasharray={circ} strokeDashoffset={offset}
            strokeLinecap="round"
            style={{
              transition: 'stroke-dashoffset 1.4s cubic-bezier(0.34,1.56,0.64,1)',
              filter: `drop-shadow(0 0 8px ${color})`,
            }}
          />
        </svg>
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{ fontFamily: 'Space Mono', fontWeight: 700,
            color, fontSize: size * 0.18, lineHeight: 1 }}>
            {animated}
          </span>
          <span style={{ fontFamily: 'Space Mono', color: '#64748B', fontSize: size * 0.07 }}>
            / 100
          </span>
        </div>
      </div>
      <div style={{
        background: `${color}18`, border: `1px solid ${color}44`,
        color, padding: '4px 14px', borderRadius: 999,
        fontFamily: 'Space Mono', fontSize: 11, fontWeight: 700, letterSpacing: '1.5px',
      }}>
        {label}
      </div>
    </div>
  )
}