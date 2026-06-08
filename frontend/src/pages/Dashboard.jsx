import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import ScoreRing from '../components/ScoreRing'
import ExplanationCard from '../components/ExplanationCard'
import api from '../utils/api'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { ArrowRight, IndianRupee, TrendingUp, AlertCircle } from 'lucide-react'

const buildChart = (loan) => {
  if (!loan) return []
  const base    = loan.pdfData?.monthlyIncome  || 80000
  const expense = loan.pdfData?.monthlyExpense || 50000
  const months  = ['Jan','Feb','Mar','Apr','May','Jun']
  return months.map((month, i) => ({
    month,
    income:  Math.round(base    * (0.85 + Math.random() * 0.3)),
    expense: Math.round(expense * (0.85 + Math.random() * 0.3)),
  }))
}

export default function Dashboard() {
  const { user }              = useAuth()
  const [loans,   setLoans]   = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/loans/my')
      .then(res => { setLoans(res.data); setLoading(false) })
      .catch(()  => setLoading(false))
  }, [])

  const latest = loans[0]

  const decisionColor = (d) =>
    d === 'Approved' ? '#00FFB2' : d === 'Rejected' ? '#FF6B35' : '#FFB800'

  return (
    <div style={{ background: '#0A0A0F', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h1 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 28, marginBottom: 4 }}>
              Welcome, {user?.name?.split(' ')[0]} 👋
            </h1>
            <p style={{ color: '#64748B' }}>{user?.businessName || 'Your business dashboard'}</p>
          </div>
          <Link to="/apply" className="btn-primary">
            New Application <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '80px 0' }}>
            <div className="spinner" style={{ width: 36, height: 36 }} />
          </div>
        ) : latest ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

            {/* Top row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>

              {/* Score */}
              <div className="card animate-fade-up stagger-1"
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center',
                  justifyContent: 'center', minHeight: 260 }}>
                <p style={{ color: '#64748B', fontSize: 11, fontFamily: 'Space Mono',
                  letterSpacing: 2, marginBottom: 20 }}>CREDIT SCORE</p>
                <ScoreRing score={latest.score || 0} />
              </div>

              {/* Decision */}
              <div className="card animate-fade-up stagger-2">
                <p style={{ color: '#64748B', fontSize: 11, fontFamily: 'Space Mono',
                  letterSpacing: 2, marginBottom: 16 }}>LOAN DECISION</p>
                <div style={{ fontFamily: 'Space Mono', fontSize: 36, fontWeight: 700,
                  color: decisionColor(latest.decision), marginBottom: 16 }}>
                  {latest.decision}
                </div>
                <div style={{ background: '#0A0A0F', border: '1px solid #1E1E2E',
                  borderRadius: 10, padding: '12px 16px' }}>
                  {[
                    { label: 'Requested',   value: `₹${Number(latest.loanAmount).toLocaleString('en-IN')}` },
                    { label: 'Risk Level',  value: latest.riskLevel },
                    { label: 'Business',    value: latest.businessName },
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between',
                      padding: '6px 0', borderBottom: i < 2 ? '1px solid #1E1E2E' : 'none' }}>
                      <span style={{ color: '#64748B', fontSize: 13 }}>{item.label}</span>
                      <span style={{ color: '#E2E8F0', fontFamily: 'Space Mono', fontSize: 12 }}>{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary stats */}
              <div className="card animate-fade-up stagger-3">
                <p style={{ color: '#64748B', fontSize: 11, fontFamily: 'Space Mono',
                  letterSpacing: 2, marginBottom: 16 }}>FINANCIAL SUMMARY</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {[
                    { icon: <IndianRupee size={14}/>, label: 'Monthly Income',
                      value: `₹${Number(latest.pdfData?.monthlyIncome || 0).toLocaleString('en-IN')}`,
                      color: '#00FFB2' },
                    { icon: <TrendingUp size={14}/>, label: 'Total Credits',
                      value: `₹${Number(latest.pdfData?.totalCredits || 0).toLocaleString('en-IN')}`,
                      color: '#7B2FFF' },
                    { icon: <AlertCircle size={14}/>, label: 'Monthly Expense',
                      value: `₹${Number(latest.pdfData?.monthlyExpense || 0).toLocaleString('en-IN')}`,
                      color: '#FF6B35' },
                  ].map((s, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center',
                      justifyContent: 'space-between', background: '#0A0A0F',
                      border: '1px solid #1E1E2E', borderRadius: 10, padding: '12px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#64748B' }}>
                        <span style={{ color: s.color }}>{s.icon}</span>
                        <span style={{ fontSize: 13 }}>{s.label}</span>
                      </div>
                      <span style={{ fontFamily: 'Space Mono', fontSize: 13, color: s.color }}>
                        {s.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Chart */}
            <div className="card animate-fade-up stagger-4">
              <p style={{ color: '#64748B', fontSize: 11, fontFamily: 'Space Mono',
                letterSpacing: 2, marginBottom: 20 }}>ESTIMATED CASH FLOW TREND</p>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={buildChart(latest)}>
                  <defs>
                    <linearGradient id="income" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#00FFB2" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#00FFB2" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="expense" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#FF6B35" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#FF6B35" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false}
                    tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
                  <Tooltip contentStyle={{ background: '#111118', border: '1px solid #1E1E2E',
                    borderRadius: 8, color: '#E2E8F0', fontSize: 13 }} />
                  <Area type="monotone" dataKey="income"  stroke="#00FFB2" fill="url(#income)"  strokeWidth={2} name="Income" />
                  <Area type="monotone" dataKey="expense" stroke="#FF6B35" fill="url(#expense)" strokeWidth={2} name="Expense" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* AI Explanation */}
            {latest.explanation && (
              <ExplanationCard
                explanation={latest.explanation}
                strengths={latest.strengths || []}
                weaknesses={latest.weaknesses || []}
                underwritingComments={latest.underwritingComments || []}
              />
            )}
          </div>
        ) : (
          <div className="card" style={{ textAlign: 'center', padding: '80px 24px' }}>
            <p style={{ color: '#64748B', marginBottom: 24, fontSize: 16 }}>
              No applications yet. Apply for your first loan!
            </p>
            <Link to="/apply" className="btn-primary">Apply Now →</Link>
          </div>
        )}
      </div>
    </div>
  )
}