import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import api from '../utils/api'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts'

export default function AdminDashboard() {
  const [loans,   setLoans]   = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/loans/all')
      .then(res => { setLoans(res.data); setLoading(false) })
      .catch(()  => setLoading(false))
  }, [])

  const approved = loans.filter(l => l.decision === 'Approved').length
  const rejected = loans.filter(l => l.decision === 'Rejected').length
  const pending  = loans.filter(l => l.decision === 'Pending' || !l.decision).length
  const rate     = loans.length ? Math.round((approved / loans.length) * 100) : 0

  const pieData = [
    { name: 'Approved', value: approved, color: '#00FFB2' },
    { name: 'Rejected', value: rejected, color: '#FF6B35' },
    { name: 'Pending',  value: pending,  color: '#7B2FFF' },
  ]

  const decisionColor = (d) =>
    d === 'Approved' ? '#00FFB2' : d === 'Rejected' ? '#FF6B35' : '#FFB800'

  return (
    <div style={{ background: '#0A0A0F', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px' }}>

        <h1 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 28, marginBottom: 32 }}>
          Admin Dashboard
        </h1>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: 16, marginBottom: 28 }}>
          {[
            { label: 'TOTAL APPS',     value: loans.length, color: '#E2E8F0' },
            { label: 'APPROVED',       value: approved,     color: '#00FFB2' },
            { label: 'REJECTED',       value: rejected,     color: '#FF6B35' },
            { label: 'APPROVAL RATE',  value: `${rate}%`,   color: '#7B2FFF' },
          ].map((s, i) => (
            <div key={i} className="card" style={{ padding: '20px' }}>
              <p style={{ color: '#64748B', fontSize: 11, fontFamily: 'Space Mono',
                letterSpacing: 1.5, marginBottom: 10 }}>{s.label}</p>
              <p style={{ fontFamily: 'Space Mono', fontSize: 34, fontWeight: 700, color: s.color }}>
                {s.value}
              </p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20, marginBottom: 28 }}>
          <div className="card">
            <p style={{ color: '#64748B', fontSize: 11, fontFamily: 'Space Mono',
              letterSpacing: 1.5, marginBottom: 20 }}>SCORE DISTRIBUTION</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={loans.slice(0, 10).map(l => ({
                name: l.businessName?.substring(0, 8),
                score: l.score || 0
              }))}>
                <XAxis dataKey="name" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} domain={[0,100]} />
                <Tooltip contentStyle={{ background: '#111118', border: '1px solid #1E1E2E',
                  borderRadius: 8, color: '#E2E8F0' }} />
                <Bar dataKey="score" fill="#7B2FFF" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <p style={{ color: '#64748B', fontSize: 11, fontFamily: 'Space Mono',
              letterSpacing: 1.5, marginBottom: 16, alignSelf: 'flex-start' }}>DECISION SPLIT</p>
            <PieChart width={150} height={150}>
              <Pie data={pieData} cx={70} cy={70} innerRadius={42} outerRadius={65} dataKey="value">
                {pieData.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
            </PieChart>
            <div style={{ width: '100%', marginTop: 12 }}>
              {pieData.map((d, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between',
                  padding: '5px 0', borderBottom: i < 2 ? '1px solid #1E1E2E' : 'none' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: d.color }} />
                    <span style={{ color: '#64748B', fontSize: 13 }}>{d.name}</span>
                  </div>
                  <span style={{ fontFamily: 'Space Mono', color: '#E2E8F0', fontSize: 13 }}>{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="card" style={{ overflow: 'hidden' }}>
          <p style={{ color: '#64748B', fontSize: 11, fontFamily: 'Space Mono',
            letterSpacing: 1.5, marginBottom: 20 }}>ALL APPLICATIONS</p>
          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: 40 }}>
              <div className="spinner" />
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #1E1E2E' }}>
                    {['Business','Owner','GST','Amount (₹)','Score','Decision','Risk'].map(h => (
                      <th key={h} style={{ textAlign: 'left', padding: '10px 12px',
                        color: '#64748B', fontSize: 11, fontFamily: 'Space Mono',
                        letterSpacing: 1, fontWeight: 400 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {loans.map((loan, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid #1E1E2E',
                      transition: 'background 0.15s' }}
                      onMouseEnter={e => e.currentTarget.style.background = '#16161F'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                      <td style={{ padding: '14px 12px', fontSize: 14 }}>{loan.businessName}</td>
                      <td style={{ padding: '14px 12px', color: '#94A3B8', fontSize: 13 }}>{loan.ownerName}</td>
                      <td style={{ padding: '14px 12px', color: '#64748B', fontSize: 11,
                        fontFamily: 'Space Mono' }}>{loan.gstNumber}</td>
                      <td style={{ padding: '14px 12px', fontFamily: 'Space Mono', fontSize: 12,
                        color: '#94A3B8' }}>{Number(loan.loanAmount).toLocaleString('en-IN')}</td>
                      <td style={{ padding: '14px 12px', fontFamily: 'Space Mono', fontSize: 14,
                        fontWeight: 700, color: decisionColor(loan.decision) }}>{loan.score || '-'}</td>
                      <td style={{ padding: '14px 12px' }}>
                        <span style={{
                          background: loan.decision === 'Approved' ? 'rgba(0,255,178,0.1)' :
                                      loan.decision === 'Rejected' ? 'rgba(255,107,53,0.1)' : 'rgba(255,184,0,0.1)',
                          color: decisionColor(loan.decision),
                          padding: '4px 10px', borderRadius: 6,
                          fontSize: 11, fontFamily: 'Space Mono', fontWeight: 700,
                        }}>{loan.decision || 'Pending'}</span>
                      </td>
                      <td style={{ padding: '14px 12px', color: '#64748B', fontSize: 13 }}>
                        {loan.riskLevel || '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {loans.length === 0 && (
                <div style={{ textAlign: 'center', padding: '48px', color: '#64748B' }}>
                  No applications yet
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}