import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Navbar from './Navbar'

const ProtectedRoute = ({ allowedRoles }) => {
  const { user } = useAuth()

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />
  }

  return (
    <div>
      <Navbar />
      <div style={{ paddingTop: '70px' }}>
        <Outlet />
      </div>
    </div>
  )
}

export default ProtectedRoute