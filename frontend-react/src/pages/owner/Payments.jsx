import { useState, useEffect } from 'react'
import { getOwnerPayments } from '../../services/api'
import Loader from '../../components/Loader'
import './Payments.css'

const Payments = () => {
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('ALL')

  useEffect(() => {
    fetchPayments()
  }, [])

  const fetchPayments = async () => {
    try {
      const response = await getOwnerPayments()
      setPayments(response.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const filteredPayments = payments.filter(p => {
    if (filter === 'ALL') return true
    return p.status === filter
  })

  const totalPaid = payments
    .filter(p => p.status === 'PAID')
    .reduce((sum, p) => sum + p.amount, 0)

  const totalPending = payments
    .filter(p => p.status === 'PENDING')
    .reduce((sum, p) => sum + p.amount, 0)

  if (loading) {
    return <Loader />
  }

  return (
    <div className="container payments-page">
      <h1>Payments Overview</h1>

      <div className="grid grid-3">
        <div className="stat-card">
          <h3>Total Paid</h3>
          <p className="stat-number success">₹{totalPaid}</p>
        </div>

        <div className="stat-card">
          <h3>Total Pending</h3>
          <p className="stat-number warning">₹{totalPending}</p>
        </div>

        <div className="stat-card">
          <h3>Total Payments</h3>
          <p className="stat-number">{payments.length}</p>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Payment Records</h2>
          <div className="filter-buttons">
            <button
              onClick={() => setFilter('ALL')}
              className={filter === 'ALL' ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'}
            >
              All
            </button>
            <button
              onClick={() => setFilter('PAID')}
              className={filter === 'PAID' ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'}
            >
              Paid
            </button>
            <button
              onClick={() => setFilter('PENDING')}
              className={filter === 'PENDING' ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'}
            >
              Pending
            </button>
          </div>
        </div>

        {filteredPayments.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--gray-600)', padding: '40px' }}>
            No {filter.toLowerCase()} payments found.
          </p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Month</th>
                <th>Meals</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Created</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.map((payment) => (
                <tr key={payment._id}>
                  <td>{payment.studentId?.name || 'N/A'}</td>
                  <td>{payment.month}</td>
                  <td>{payment.totalMeals}</td>
                  <td>₹{payment.amount}</td>
                  <td>
                    <span className={`badge badge-${payment.status === 'PAID' ? 'success' : 'warning'}`}>
                      {payment.status}
                    </span>
                  </td>
                  <td>{new Date(payment.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default Payments