import axios from 'axios'

const API_BASE_URL = 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Auth
export const login = (email, password) => 
  api.post('/auth/login', { email, password })

export const register = (name, email, password) => 
  api.post('/auth/register', { name, email, password })

// Owner
export const createMess = (data) => 
  api.post('/owner/create-mess', data)

export const addStudent = (data) => 
  api.post('/owner/add-student', data)

export const getStudents = () => 
  api.get('/owner/students')

export const deleteStudent = (id) => 
  api.delete(`/owner/student/${id}`)

export const getOwnerStats = () => 
  api.get('/owner/stats')

export const getTodayBreakdown = () => 
  api.get('/owner/meals/today-breakdown')

export const getMealHistory = () => 
  api.get('/owner/meals/history')

export const getOwnerPayments = () => 
  api.get('/owner/payments')

export const getOwnerAnalytics = () => 
  api.get('/owner/analytics')

export const generateQR = () => 
  api.get('/owner/qr')

export const recordMeal = (data) => 
  api.post('/owner/record-meal', data)

// Student
export const getStudentMeals = () => 
  api.get('/student/meals')

export const getStudentMealSummary = (year, month) => 
  api.get(`/student/meal-summary?year=${year}&month=${month}`)

export const getStudentMonthlyBill = (year, month) => 
  api.get(`/student/monthly-bill?year=${year}&month=${month}`)

export const createPayment = (year, month) => 
  api.post('/student/create-payment', { year, month })

export const getStudentPayments = () => 
  api.get('/student/payments')

// Billing
export const generateBill = (studentId, month) => 
  api.post('/billing/generate', { studentId, month })

export const payBill = (paymentId) => 
  api.post('/billing/pay', { paymentId })

export const getPaymentHistory = () => 
  api.get('/billing/payment-history')

// Meal
export const scanMeal = (messId, date, type) => 
  api.post('/meal/scan', { messId, date, type })

export default api