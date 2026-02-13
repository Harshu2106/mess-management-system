import { useState, useRef } from 'react'
import { scanMeal } from '../../services/api'
import './ScanQR.css'

const ScanQR = () => {
  const [scanning, setScanning] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [manualData, setManualData] = useState('')
  const videoRef = useRef(null)

  const handleManualScan = async () => {
    setError('')
    setMessage('')

    try {
      const data = JSON.parse(manualData)
      const response = await scanMeal(data.messId, data.date, data.type)
      setMessage(response.data.message)
      setManualData('')
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid QR data')
    }
  }

  return (
    <div className="container scan-page">
      <h1>Scan QR Code</h1>

      <div className="scan-card">
        <div className="scan-instructions">
          <h2>How to Scan</h2>
          <ol>
            <li>Get the QR data from your mess owner</li>
            <li>Paste it in the box below</li>
            <li>Click "Scan" to mark your meal</li>
          </ol>
        </div>

        <div className="manual-scan">
          <h3>Manual QR Data Entry</h3>
          <textarea
            value={manualData}
            onChange={(e) => setManualData(e.target.value)}
            placeholder='Paste QR data here, e.g., {"messId":"...","date":"2025-02-07","type":"MEAL_QR"}'
            rows="4"
          />
          <button onClick={handleManualScan} className="btn btn-primary" disabled={!manualData}>
            Scan QR
          </button>
        </div>

        {message && <div className="success-message">{message}</div>}
        {error && <div className="error-message">{error}</div>}

        <div className="scan-note">
          <p>
            <strong>Note:</strong> QR scanning is only valid during meal times:
          </p>
          <ul>
            <li>Breakfast: 6:00 AM - 10:00 AM</li>
            <li>Lunch: 12:00 PM - 3:00 PM</li>
            <li>Dinner: 7:00 PM - 10:00 PM</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default ScanQR