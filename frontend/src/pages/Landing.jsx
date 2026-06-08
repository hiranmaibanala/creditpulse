import { Link } from 'react-router-dom'
import { Zap, Shield, Clock, ArrowRight, BarChart3, Activity } from 'lucide-react'

export default function Landing() {
  return (
    <div style={{ background: '#0A0A0F', minHeight: '100vh' }}>

      {/* Navbar */}
      <nav style={{ borderBottom: '1px solid #1E1E2E', padding: '0 32px', height: 64,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'rgba(17,17,24,0.9)', backdropFilter: 'blur(12px)',
        position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 9,
            background: 'linear-gradient(135deg, #00FFB2, #7B2FFF)',
            display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Activity size={16} color="#0A0A0F" strokeWidth={2.5} />
          </div>
          <span style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 20 }}
            className="gradient-text">CreditPulse</span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Link to="/login"  className="btn-ghost"   style={{ padding: '8px 20px' }}>Login</Link>
          <Link to="/signup" className="btn-primary" style={{ padding: '8px 20px' }}>Get Started</Link>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 32px 60px', textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8,
          background: '#111118', border: '1px solid #1E1E2E',
          borderRadius: 999, padding: '6px 16px', marginBottom: 32 }}>
          <Zap size={13} color="#00FFB2" />
          <span style={{ color: '#94A3B8', fontSize: 13 }}>AI-Powered Loan Underwriting</span>
        </div>

        <h1 style={{ fontFamily: 'Syne', fontWeight: 800, lineHeight: 1.1, marginBottom: 24,
          fontSize: 'clamp(38px, 6vw, 72px)' }}>
          Business Loan Decision<br />
          <span className="gradient-text">in 60 Seconds</span>
        </h1>

        <p style={{ color: '#64748B', fontSize: 18, maxWidth: 520,
          margin: '0 auto 40px', lineHeight: 1.8 }}>
          CreditPulse uses AI to analyse your bank statement and deliver
          an instant, explainable loan decision for your business.
        </p>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/signup" className="btn-primary" style={{ fontSize: 15, padding: '14px 28px' }}>
            Apply Now <ArrowRight size={18} />
          </Link>
          <Link to="/login" className="btn-ghost" style={{ fontSize: 15, padding: '14px 28px' }}>
            View Dashboard
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div style={{ maxWidth: 800, margin: '0 auto 80px', padding: '0 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {[
            { value: '60s',   label: 'Decision Time',  color: '#00FFB2' },
            { value: '94%',   label: 'Accuracy Rate',  color: '#7B2FFF' },
            { value: '₹50Cr+',label: 'Loans Processed',color: '#FF6B35' },
          ].map((s, i) => (
            <div key={i} className="card" style={{ textAlign: 'center', padding: '28px 16px' }}>
              <div style={{ fontFamily: 'Space Mono', fontSize: 36, fontWeight: 700,
                color: s.color, marginBottom: 8 }}>{s.value}</div>
              <div style={{ color: '#64748B', fontSize: 13 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 32px 80px' }}>
        <h2 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 32,
          textAlign: 'center', marginBottom: 48 }}>How It Works</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          {[
            { icon: <Shield size={24} />, color: '#00FFB2', title: 'Upload Documents',
              desc: 'Submit your bank statement PDF and basic business details securely.' },
            { icon: <BarChart3 size={24} />, color: '#7B2FFF', title: 'AI Analysis',
              desc: 'Our AI reads your financial signals and builds your credit profile instantly.' },
            { icon: <Clock size={24} />, color: '#FF6B35', title: 'Instant Decision',
              desc: 'Get an approved, rejected, or counter-offer decision with full AI explanation.' },
          ].map((f, i) => (
            <div key={i} className="card" style={{ borderColor: `${f.color}22` }}>
              <div style={{ color: f.color, marginBottom: 16 }}>{f.icon}</div>
              <h3 style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: 12, fontSize: 18 }}>{f.title}</h3>
              <p style={{ color: '#64748B', fontSize: 14, lineHeight: 1.7 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}