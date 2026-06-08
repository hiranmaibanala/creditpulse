import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { LogOut, LayoutDashboard, FileText, ShieldCheck, Activity } from 'lucide-react'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const handleLogout = () => { logout(); navigate('/') }

  const NavLink = ({ to, icon, label }) => {
    const active = pathname === to
    return (
      <Link to={to} style={{
        display: 'flex', alignItems: 'center', gap: 6,
        color: active ? '#00FFB2' : '#64748B',
        fontSize: 13, fontWeight: active ? 600 : 400,
        textDecoration: 'none', padding: '6px 10px', borderRadius: 8,
        background: active ? 'rgba(0,255,178,0.08)' : 'transparent',
        transition: 'all 0.2s',
      }}>
        {icon}{label}
      </Link>
    )
  }

  const isAdmin = user?.role === 'admin'

  return (
    <nav style={{
      background: 'rgba(17,17,24,0.9)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid #1E1E2E',
      position: 'sticky', top: 0, zIndex: 100,
    }}>
      <div style={{
        maxWidth: 1280, margin: '0 auto', padding: '0 24px',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', height: 60
      }}>

        {/* Logo */}
        <Link to={isAdmin ? '/admin' : '/'} style={{
          textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10
        }}>
          <div style={{
            width: 34, height: 34, borderRadius: 9,
            background: 'linear-gradient(135deg, #00FFB2, #7B2FFF)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Activity size={16} color="#0A0A0F" strokeWidth={2.5} />
          </div>
          <span style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 18 }}
            className="gradient-text">CreditPulse</span>
        </Link>

        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>

            {/* Admin sees only Admin Dashboard */}
            {isAdmin ? (
              <>
                <NavLink
                  to="/admin"
                  icon={<ShieldCheck size={14} />}
                  label="Admin Dashboard"
                />
                {/* Admin role badge */}
                <div style={{
                  background: 'rgba(123,47,255,0.15)',
                  border: '1px solid rgba(123,47,255,0.3)',
                  color: '#7B2FFF',
                  padding: '3px 10px', borderRadius: 999,
                  fontSize: 11, fontFamily: 'Space Mono',
                  fontWeight: 700, letterSpacing: '1px',
                  marginLeft: 4,
                }}>
                  ADMIN
                </div>
              </>
            ) : (
              // Regular user sees Dashboard + Apply
              <>
                <NavLink
                  to="/dashboard"
                  icon={<LayoutDashboard size={14} />}
                  label="Dashboard"
                />
                <NavLink
                  to="/apply"
                  icon={<FileText size={14} />}
                  label="Apply"
                />
              </>
            )}

            <div style={{ width: 1, height: 20, background: '#1E1E2E', margin: '0 8px' }} />

            {/* User avatar + logout */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 30, height: 30, borderRadius: '50%',
                background: isAdmin
                  ? 'linear-gradient(135deg, #7B2FFF, #FF6B35)'
                  : 'linear-gradient(135deg, #7B2FFF, #00FFB2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 12, fontWeight: 700, color: '#0A0A0F',
              }}>
                {user.name?.[0]?.toUpperCase()}
              </div>
              <button onClick={handleLogout} style={{
                display: 'flex', alignItems: 'center', gap: 5,
                background: '#1E1E2E', border: 'none', color: '#64748B',
                padding: '6px 10px', borderRadius: 8,
                cursor: 'pointer', fontSize: 12,
              }}>
                <LogOut size={13} /> Logout
              </button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 8 }}>
            <Link to="/login"  className="btn-ghost"   style={{ padding: '8px 16px', fontSize: 13 }}>Login</Link>
            <Link to="/signup" className="btn-primary" style={{ padding: '8px 16px', fontSize: 13 }}>Get Started</Link>
          </div>
        )}
      </div>
    </nav>
  )
}