import './Loader.css'

const Loader = ({ fullScreen = false }) => {
  if (fullScreen) {
    return (
      <div className="loader-fullscreen">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <div className="loader-inline">
      <div className="spinner"></div>
    </div>
  )
}

export default Loader