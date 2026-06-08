import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider, useAuth } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Signup from './pages/Signup'
import LoanForm from './pages/LoanForm'
import Dashboard from './pages/Dashboard'
import AdminDashboard from './pages/AdminDashboard'

// Blocks admin from accessing user-only pages
function UserOnlyRoute({ children }) {
  const { user, token } = useAuth()
  if (!token) return <Navigate to="/login" replace />
  if (user?.role === 'admin') return <Navigate to="/admin" replace />
  return children
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#111118',
              color: '#E2E8F0',
              border: '1px solid #1E1E2E',
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '14px',
            },
            success: { iconTheme: { primary: '#00FFB2', secondary: '#0A0A0F' } },
            error:   { iconTheme: { primary: '#FF6B35', secondary: '#0A0A0F' } },
          }}
        />
        <Routes>
          <Route path="/"          element={<Landing />} />
          <Route path="/login"     element={<Login />} />
          <Route path="/signup"    element={<Signup />} />
          <Route path="/apply"     element={<UserOnlyRoute><LoanForm /></UserOnlyRoute>} />
          <Route path="/dashboard" element={<UserOnlyRoute><Dashboard /></UserOnlyRoute>} />
          <Route path="/admin"     element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}