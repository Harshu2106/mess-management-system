import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createMess } from '../../services/api'
import './CreateMess.css'

const CreateMess = () => {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    contact: '',
    pricePerMeal: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await createMess({
        ...formData,
        pricePerMeal: Number(formData.pricePerMeal)
      })
      navigate('/owner/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create mess')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container create-mess-page">
      <div className="create-mess-card">
        <h1>Create Your Mess</h1>
        <p className="subtitle">Set up your mess to start managing students and meals</p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Mess Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="e.g., Sunrise Mess"
            />
          </div>

          <div className="input-group">
            <label>Address *</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              placeholder="Full address of your mess"
            />
          </div>

          <div className="input-group">
            <label>Contact Number *</label>
            <input
              type="text"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              required
              placeholder="e.g., +91 9876543210"
            />
          </div>

          <div className="input-group">
            <label>Price Per Meal (₹) *</label>
            <input
              type="number"
              name="pricePerMeal"
              value={formData.pricePerMeal}
              onChange={handleChange}
              required
              min="1"
              placeholder="e.g., 50"
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? 'Creating...' : 'Create Mess'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default CreateMess