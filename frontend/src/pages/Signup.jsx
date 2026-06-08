import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../utils/api'
import toast from 'react-hot-toast'
import { Activity } from 'lucide-react'

export default function Signup() {
  const [form,    setForm]    = useState({ name: '', email: '', password: '', businessName: '' })
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate  = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await api.post('/auth/signup', form)
      login(res.data.user, res.data.token)
      toast.success('Account created! Let\'s apply for a loan.')
      navigate('/apply')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Signup failed')
    } finally {
      setLoading(false)
    }
  }

  const fields = [
    { key: 'name',         label: 'FULL NAME',      type: 'text',     placeholder: 'Rajesh Kumar' },
    { key: 'businessName', label: 'BUSINESS NAME',  type: 'text',     placeholder: 'ABC Traders Pvt Ltd' },
    { key: 'email',        label: 'EMAIL',           type: 'email',    placeholder: 'you@business.com' },
    { key: 'password',     label: 'PASSWORD',        type: 'password', placeholder: '••••••••' },
  ]

  return (
    <div style={{ background: '#0A0A0F', minHeight: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div className="card animate-fade-up" style={{ width: '100%', maxWidth: 440 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, margin: '0 auto 16px',
            background: 'linear-gradient(135deg, #00FFB2, #7B2FFF)',
            display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Activity size={22} color="#0A0A0F" />
          </div>
          <h1 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 26, marginBottom: 8 }}>Create Account</h1>
          <p style={{ color: '#64748B', fontSize: 14 }}>Get your loan decision in 60 seconds</p>
        </div>

        <form onSubmit={handleSubmit}>
          {fields.map(f => (
            <div key={f.key} style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', color: '#64748B', fontSize: 12,
                fontFamily: 'Space Mono', letterSpacing: 1, marginBottom: 6 }}>{f.label}</label>
              <input type={f.type} className="input-field" placeholder={f.placeholder}
                value={form[f.key]} onChange={e => setForm({...form, [f.key]: e.target.value})} required />
            </div>
          ))}
          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: 8 }} disabled={loading}>
            {loading ? <><div className="spinner" />Creating account...</> : 'Create Account'}
          </button>
        </form>

        <p style={{ color: '#64748B', fontSize: 14, textAlign: 'center', marginTop: 24 }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#00FFB2', textDecoration: 'none' }}>Sign in</Link>
        </p>
      </div>
    </div>
  )
}