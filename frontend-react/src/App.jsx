import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'

// Pages
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'

// Owner Pages
import OwnerDashboard from './pages/owner/OwnerDashboard'
import CreateMess from './pages/owner/CreateMess'
import Students from './pages/owner/Students'
import Payments from './pages/owner/Payments'
import Analytics from './pages/owner/Analytics'
import QRCode from './pages/owner/QRCode'

// Student Pages
import StudentDashboard from './pages/student/StudentDashboard'
import ScanQR from './pages/student/ScanQR'
import StudentPayments from './pages/student/StudentPayments'

// Components
import ProtectedRoute from './components/ProtectedRoute'
import Loader from './components/Loader'

function App() {
  const { loading } = useAuth()

  if (loading) {
    return <Loader fullScreen />
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Owner Routes */}
        <Route path="/owner" element={<ProtectedRoute allowedRoles={['OWNER']} />}>
          <Route path="dashboard" element={<OwnerDashboard />} />
          <Route path="create-mess" element={<CreateMess />} />
          <Route path="students" element={<Students />} />
          <Route path="payments" element={<Payments />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="qr" element={<QRCode />} />
        </Route>

        {/* Student Routes */}
        <Route path="/student" element={<ProtectedRoute allowedRoles={['STUDENT']} />}>
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="scan" element={<ScanQR />} />
          <Route path="payments" element={<StudentPayments />} />
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  )
}

export default App