import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useEffect } from 'react'
import './Home.css'

const Home = () => {
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (user) {
      if (user.role === 'OWNER') {
        navigate('/owner/dashboard')
      } else if (user.role === 'STUDENT') {
        navigate('/student/dashboard')
      }
    }
  }, [user, navigate])

  return (
    <div className="home-page">
      <div className="home-hero">
        <h1>Mess Management System</h1>
        <p>Simplify meal tracking and billing for mess owners and students</p>

        <div className="home-actions">
          <Link to="/login" className="btn btn-primary btn-lg">
            Login
          </Link>
          <Link to="/register" className="btn btn-outline btn-lg">
            Register as Owner
          </Link>
        </div>
      </div>

      <div className="home-features">
        <div className="container">
          <h2>Features</h2>
          <div className="grid grid-3">
            <div className="feature-card">
              <h3>📊 Dashboard</h3>
              <p>Real-time stats and analytics for owners</p>
            </div>
            <div className="feature-card">
              <h3>📱 QR Scanning</h3>
              <p>Students scan QR codes to mark meals</p>
            </div>
            <div className="feature-card">
              <h3>💰 Billing</h3>
              <p>Automated monthly bill generation and payment tracking</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home