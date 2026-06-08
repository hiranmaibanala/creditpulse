import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../utils/api'
import toast from 'react-hot-toast'
import { Activity } from 'lucide-react'

export default function Login() {
  const [form,    setForm]    = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate  = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await api.post('/auth/login', form)
      login(res.data.user, res.data.token)
      toast.success('Welcome back!')
      navigate('/dashboard')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ background: '#0A0A0F', minHeight: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div className="card animate-fade-up" style={{ width: '100%', maxWidth: 420 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, margin: '0 auto 16px',
            background: 'linear-gradient(135deg, #00FFB2, #7B2FFF)',
            display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Activity size={22} color="#0A0A0F" />
          </div>
          <h1 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 26, marginBottom: 8 }}>Welcome Back</h1>
          <p style={{ color: '#64748B', fontSize: 14 }}>Sign in to your CreditPulse account</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', color: '#64748B', fontSize: 12,
              fontFamily: 'Space Mono', letterSpacing: 1, marginBottom: 6 }}>EMAIL</label>
            <input type="email" className="input-field" placeholder="you@business.com"
              value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
          </div>
          <div style={{ marginBottom: 24 }}>
            <label style={{ display: 'block', color: '#64748B', fontSize: 12,
              fontFamily: 'Space Mono', letterSpacing: 1, marginBottom: 6 }}>PASSWORD</label>
            <input type="password" className="input-field" placeholder="••••••••"
              value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? <><div className="spinner" />Signing in...</> : 'Sign In'}
          </button>
        </form>

        <p style={{ color: '#64748B', fontSize: 14, textAlign: 'center', marginTop: 24 }}>
          Don't have an account?{' '}
          <Link to="/signup" style={{ color: '#00FFB2', textDecoration: 'none' }}>Sign up free</Link>
        </p>
      </div>
    </div>
  )
}