import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Navbar.css'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const isOwner = user?.role === 'OWNER'
  const isStudent = user?.role === 'STUDENT'

  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <Link to="/" className="navbar-brand">
          Mess Management
        </Link>

        <div className="navbar-links">
          {isOwner && (
            <>
              <Link to="/owner/dashboard">Dashboard</Link>
              <Link to="/owner/students">Students</Link>
              <Link to="/owner/payments">Payments</Link>
              <Link to="/owner/analytics">Analytics</Link>
              <Link to="/owner/qr">QR Code</Link>
            </>
          )}

          {isStudent && (
            <>
              <Link to="/student/dashboard">Dashboard</Link>
              <Link to="/student/scan">Scan QR</Link>
              <Link to="/student/payments">Payments</Link>
            </>
          )}

          <button onClick={handleLogout} className="btn btn-danger btn-sm">
            Logout
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar