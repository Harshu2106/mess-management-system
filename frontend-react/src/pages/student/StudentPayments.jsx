import { useState, useEffect } from 'react'
import { getStudentPayments, getStudentMonthlyBill, createPayment, payBill } from '../../services/api'
import Loader from '../../components/Loader'
import './StudentPayments.css'

const StudentPayments = () => {
  const [payments, setPayments] = useState([])
  const [currentBill, setCurrentBill] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const currentDate = new Date()
  const currentYear = currentDate.getFullYear()
  const currentMonth = currentDate.getMonth() + 1

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [paymentsRes, billRes] = await Promise.all([
        getStudentPayments(),
        getStudentMonthlyBill(currentYear, currentMonth)
      ])
      setPayments(paymentsRes.data)
      setCurrentBill(billRes.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleCreatePayment = async () => {
    setError('')
    setSuccess('')

    try {
      await createPayment(currentYear, currentMonth)
      setSuccess('Payment record created')
      fetchData()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create payment')
    }
  }

  const handlePay = async (paymentId) => {
    setError('')
    setSuccess('')

    try {
      await payBill(paymentId)
      setSuccess('Payment successful!')
      fetchData()
    } catch (err) {
      setError(err.response?.data?.message || 'Payment failed')
    }
  }

  if (loading) {
    return <Loader />
  }

  return (
    <div className="container student-payments-page">
      <h1>My Payments</h1>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div className="card">
        <h2>Current Month Bill</h2>
        {currentBill && (
          <div className="bill-summary">
            <div className="bill-item">
              <span>Month:</span>
              <strong>{currentBill.month}</strong>
            </div>
            <div className="bill-item">
              <span>Price per Meal:</span>
              <strong>₹{currentBill.pricePerMeal}</strong>
            </div>
            <div className="bill-item">
              <span>Total Meals:</span>
              <strong>{currentBill.totalMeals}</strong>
            </div>
            <div className="bill-item total">
              <span>Total Amount:</span>
              <strong>₹{currentBill.amount}</strong>
            </div>

            <button onClick={handleCreatePayment} className="btn btn-primary" style={{ marginTop: '16px' }}>
              Create Payment Record
            </button>
          </div>
        )}
      </div>

      <div className="card">
        <h2>Payment History</h2>
        {payments.length === 0 ? (
          <p className="empty-state">No payment records yet</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Month</th>
                <th>Meals</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment._id}>
                  <td>{payment.month}</td>
                  <td>{payment.totalMeals}</td>
                  <td>₹{payment.amount}</td>
                  <td>
                    <span className={`badge badge-${payment.status === 'PAID' ? 'success' : 'warning'}`}>
                      {payment.status}
                    </span>
                  </td>
                  <td>
                    {payment.status === 'PENDING' && (
                      <button
                        onClick={() => handlePay(payment._id)}
                        className="btn btn-secondary btn-sm"
                      >
                        Pay Now
                      </button>
                    )}
                    {payment.status === 'PAID' && (
                      <span style={{ color: 'var(--gray-600)', fontSize: '14px' }}>
                        Paid on {new Date(payment.paidAt).toLocaleDateString()}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default StudentPayments