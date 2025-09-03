import { Routes, Route, Navigate, Link } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import StudentDashboard from './pages/StudentDashboard'
import InstructorDashboard from './pages/InstructorDashboard'
import AdminDashboard from './pages/AdminDashboard'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'

function ProtectedRoute({ roles, children }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />
  return children
}

function Layout({ children }) {
  const { user, logout, toggleTheme, theme } = useAuth()
  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-primary text-white p-4 hidden md:block">
        <h1 className="text-xl font-semibold mb-4">University CMS</h1>
        <nav className="space-y-2">
          <Link to="/" className="block hover:text-accent">Home</Link>
          <Link to="/student" className="block hover:text-accent">Student</Link>
          <Link to="/instructor" className="block hover:text-accent">Instructor</Link>
          <Link to="/admin" className="block hover:text-accent">Admin</Link>
        </nav>
      </aside>
      <main className="flex-1">
        <header className="flex items-center justify-between p-4 border-b">
          <div />
          <div className="flex items-center gap-2">
            <button onClick={toggleTheme} className="px-3 py-1 border rounded">
              {theme === 'dark' ? 'Light' : 'Dark'} Mode
            </button>
            {user ? (
              <>
                <span className="text-sm">{user.name} ({user.role})</span>
                <button onClick={logout} className="px-3 py-1 bg-accent text-white rounded">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="px-3 py-1 border rounded">Login</Link>
                <Link to="/register" className="px-3 py-1 border rounded">Register</Link>
              </>
            )}
          </div>
        </header>
        <div className="p-4">{children}</div>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<div>Welcome to University CMS</div>} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/student" element={<ProtectedRoute roles={["student"]}><StudentDashboard /></ProtectedRoute>} />
          <Route path="/instructor" element={<ProtectedRoute roles={["instructor", "admin"]}><InstructorDashboard /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute roles={["admin"]}><AdminDashboard /></ProtectedRoute>} />
        </Routes>
      </Layout>
    </AuthProvider>
  )
}


