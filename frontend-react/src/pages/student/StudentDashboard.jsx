import { useState, useEffect } from 'react'
import { getStudentMeals, getStudentMealSummary } from '../../services/api'
import Loader from '../../components/Loader'
import './StudentDashboard.css'

const StudentDashboard = () => {
  const [meals, setMeals] = useState([])
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(true)

  const currentDate = new Date()
  const currentYear = currentDate.getFullYear()
  const currentMonth = currentDate.getMonth() + 1

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [mealsRes, summaryRes] = await Promise.all([
        getStudentMeals(),
        getStudentMealSummary(currentYear, currentMonth)
      ])
      setMeals(mealsRes.data)
      setSummary(summaryRes.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <Loader />
  }

  return (
    <div className="container student-dashboard">
      <h1>My Dashboard</h1>

      <div className="grid grid-4">
        <div className="stat-card">
          <h3>Breakfast</h3>
          <p className="stat-number">{summary?.BREAKFAST || 0}</p>
        </div>

        <div className="stat-card">
          <h3>Lunch</h3>
          <p className="stat-number">{summary?.LUNCH || 0}</p>
        </div>

        <div className="stat-card">
          <h3>Dinner</h3>
          <p className="stat-number">{summary?.DINNER || 0}</p>
        </div>

        <div className="stat-card">
          <h3>Total Meals</h3>
          <p className="stat-number">{summary?.totalMeals || 0}</p>
        </div>
      </div>

      <div className="card">
        <h2>Recent Meal History</h2>
        {meals.length === 0 ? (
          <p className="empty-state">No meals recorded yet. Start scanning QR codes!</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Meal Type</th>
                <th>Scanned At</th>
                <th>Source</th>
              </tr>
            </thead>
            <tbody>
              {meals.slice(0, 10).map((meal) => (
                <tr key={meal._id}>
                  <td>{meal.date}</td>
                  <td>
                    <span className={`badge badge-${meal.mealType === 'BREAKFAST' ? 'warning' : meal.mealType === 'LUNCH' ? 'success' : 'danger'}`}>
                      {meal.mealType}
                    </span>
                  </td>
                  <td>{new Date(meal.scannedAt).toLocaleString()}</td>
                  <td>{meal.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default StudentDashboard