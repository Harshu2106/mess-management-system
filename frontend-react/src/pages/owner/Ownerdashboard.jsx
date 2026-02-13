import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getOwnerStats, getTodayBreakdown } from '../../services/api'
import Loader from '../../components/Loader'
import './OwnerDashboard.css'
import { useAuth } from '../../context/AuthContext'

const OwnerDashboard = () => {
  const [stats, setStats] = useState(null)
  const [breakdown, setBreakdown] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [statsRes, breakdownRes] = await Promise.all([
        getOwnerStats(),
        getTodayBreakdown()
      ])
      setStats(statsRes.data)
      setBreakdown(breakdownRes.data)
    } catch (err) {
      if (err.response?.status === 400 && err.response?.data?.message === 'Mess not found') {
        navigate('/owner/create-mess')
      } else {
        setError('Failed to load dashboard data')
      }
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <Loader />
  }

  if (error) {
    return (
      <div className="container" style={{ paddingTop: '40px' }}>
        <div className="error-message">{error}</div>
      </div>
    )
  }

  return (
    <div className="container dashboard-page">
      <h1>Owner Dashboard</h1>

      <div className="grid grid-3">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>Total Students</h3>
            <p className="stat-number">{stats?.totalStudents || 0}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🍽️</div>
          <div className="stat-content">
            <h3>Meals Today</h3>
            <p className="stat-number">{stats?.mealsToday || 0}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Total Meals</h3>
            <p className="stat-number">{stats?.totalMeals || 0}</p>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: '24px' }}>
        <h2>Today's Meal Breakdown</h2>
        <div className="grid grid-3" style={{ marginTop: '16px' }}>
          <div className="breakdown-item">
            <span className="breakdown-label">Breakfast</span>
            <span className="breakdown-value">{breakdown?.breakfast || 0}</span>
          </div>
          <div className="breakdown-item">
            <span className="breakdown-label">Lunch</span>
            <span className="breakdown-value">{breakdown?.lunch || 0}</span>
          </div>
          <div className="breakdown-item">
            <span className="breakdown-label">Dinner</span>
            <span className="breakdown-value">{breakdown?.dinner || 0}</span>
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="grid grid-4" style={{ marginTop: '16px' }}>
          <Link to="/owner/students" className="action-card">
            <div className="action-icon">👥</div>
            <h3>Manage Students</h3>
          </Link>
          <Link to="/owner/payments" className="action-card">
            <div className="action-icon">💰</div>
            <h3>View Payments</h3>
          </Link>
          <Link to="/owner/analytics" className="action-card">
            <div className="action-icon">📈</div>
            <h3>Analytics</h3>
          </Link>
          <Link to="/owner/qr" className="action-card">
            <div className="action-icon">📱</div>
            <h3>Generate QR</h3>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default OwnerDashboard