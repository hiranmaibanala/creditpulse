import { TrendingUp, TrendingDown, MessageSquare } from 'lucide-react'

export default function ExplanationCard({ explanation, strengths = [], weaknesses = [], underwritingComments = [] }) {
  return (
    <div className="card animate-fade-up" style={{ borderColor: 'rgba(123,47,255,0.2)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        <div style={{ width: 36, height: 36, borderRadius: 9,
          background: 'rgba(123,47,255,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <MessageSquare size={16} color="#7B2FFF" />
        </div>
        <div>
          <h3 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 16 }}>AI Underwriter Analysis</h3>
          <p style={{ color: '#64748B', fontSize: 12 }}>Powered by Gemini AI</p>
        </div>
      </div>

      <div style={{ background: '#0A0A0F', border: '1px solid #1E1E2E',
        borderRadius: 10, padding: '16px 18px', marginBottom: 20 }}>
        <p style={{ color: '#94A3B8', lineHeight: 1.8, fontSize: 14 }}>{explanation}</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
            <TrendingUp size={14} color="#00FFB2" />
            <span style={{ fontFamily: 'Space Mono', fontSize: 11, color: '#00FFB2',
              letterSpacing: '1.5px', fontWeight: 700 }}>STRENGTHS</span>
          </div>
          {strengths.map((s, i) => (
            <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
              <div style={{ width: 16, height: 16, borderRadius: '50%', flexShrink: 0, marginTop: 2,
                background: 'rgba(0,255,178,0.1)', border: '1px solid rgba(0,255,178,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#00FFB2' }} />
              </div>
              <span style={{ color: '#94A3B8', fontSize: 13, lineHeight: 1.5 }}>{s}</span>
            </div>
          ))}
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
            <TrendingDown size={14} color="#FF6B35" />
            <span style={{ fontFamily: 'Space Mono', fontSize: 11, color: '#FF6B35',
              letterSpacing: '1.5px', fontWeight: 700 }}>RISK FLAGS</span>
          </div>
          {weaknesses.map((w, i) => (
            <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
              <div style={{ width: 16, height: 16, borderRadius: '50%', flexShrink: 0, marginTop: 2,
                background: 'rgba(255,107,53,0.1)', border: '1px solid rgba(255,107,53,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#FF6B35' }} />
              </div>
              <span style={{ color: '#94A3B8', fontSize: 13, lineHeight: 1.5 }}>{w}</span>
            </div>
          ))}
        </div>
      </div>

      {underwritingComments.length > 0 && (
        <>
          <div className="divider" />
          <p style={{ fontFamily: 'Space Mono', fontSize: 11, color: '#7B2FFF',
            letterSpacing: '1.5px', marginBottom: 12 }}>UNDERWRITING COMMENTS</p>
          {underwritingComments.map((c, i) => (
            <div key={i} style={{ background: 'rgba(123,47,255,0.06)',
              borderLeft: '2px solid rgba(123,47,255,0.3)',
              padding: '10px 14px', borderRadius: '0 8px 8px 0', marginBottom: 8 }}>
              <span style={{ color: '#94A3B8', fontSize: 13, lineHeight: 1.6 }}>
                <span style={{ color: '#7B2FFF', marginRight: 6 }}>#{i + 1}</span>{c}
              </span>
            </div>
          ))}
        </>
      )}
    </div>
  )
}