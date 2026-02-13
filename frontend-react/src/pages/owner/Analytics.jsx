import { useState, useEffect } from 'react'
import { getOwnerAnalytics } from '../../services/api'
import Loader from '../../components/Loader'
import './Analytics.css'

const Analytics = () => {
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAnalytics()
  }, [])

  const fetchAnalytics = async () => {
    try {
      const response = await getOwnerAnalytics()
      setAnalytics(response.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <Loader />
  }

  const mealCounts = analytics?.meals || []
  const paymentStatus = analytics?.paymentStatus || []
  const revenue = analytics?.revenue || []

  return (
    <div className="container analytics-page">
      <h1>Analytics Dashboard</h1>

      <div className="grid grid-2">
        <div className="card">
          <h2>Meal Distribution</h2>
          {mealCounts.length === 0 ? (
            <p className="empty-state">No meal data available</p>
          ) : (
            <div className="analytics-list">
              {mealCounts.map((item) => (
                <div key={item._id} className="analytics-item">
                  <span className="analytics-label">{item._id}</span>
                  <span className="analytics-value">{item.count}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h2>Payment Status</h2>
          {paymentStatus.length === 0 ? (
            <p className="empty-state">No payment data available</p>
          ) : (
            <div className="analytics-list">
              {paymentStatus.map((item) => (
                <div key={item._id} className="analytics-item">
                  <span className="analytics-label">{item._id}</span>
                  <span className="analytics-value">{item.count}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="card">
        <h2>Monthly Revenue</h2>
        {revenue.length === 0 ? (
          <p className="empty-state">No revenue data available</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Month</th>
                <th>Total Amount</th>
                <th>Paid Amount</th>
                <th>Pending</th>
              </tr>
            </thead>
            <tbody>
              {revenue.map((item) => (
                <tr key={item._id}>
                  <td>{item._id}</td>
                  <td>₹{item.totalAmount}</td>
                  <td>₹{item.paidAmount}</td>
                  <td>₹{item.totalAmount - item.paidAmount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default Analytics