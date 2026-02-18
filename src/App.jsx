import { useState, useEffect } from 'react'
import './App.css'
import JobList from './components/JobList'
import LoadingSpinner from './components/LoadingSpinner'
import { API_BASE_URL, CANDIDATE_DATA } from './constants'
import { parseApiError, getNetworkErrorMessage } from './utils/apiHelpers'

function App() {
  const [jobs, setJobs] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/jobs/get-list`)
        
        if (!response.ok) {
          const apiError = await parseApiError(response)
          throw apiError
        }

        const data = await response.json()
        setJobs(data)
      } catch (err) {
        // Handle network errors vs API errors
        const errorMessage = getNetworkErrorMessage(err)
        setError(errorMessage)
      } finally {
        setIsLoading(false)
      }
    }

    fetchJobs()
  }, [])

  return (
    <div className="app">
      <header className="app-header">
        <h1>Nimble Gravity - Job Applications</h1>
        <p className="subtitle">Apply to open positions</p>
      </header>

      <main className="app-main">
        {isLoading && <LoadingSpinner />}
        
        {error && (
          <div className="error-container">
            <p className="error-text">⚠️ Error loading positions: {error}</p>
            <button onClick={() => window.location.reload()} className="retry-button">
              Retry
            </button>
          </div>
        )}
        
        {!isLoading && !error && (
          <JobList jobs={jobs} candidateData={CANDIDATE_DATA} />
        )}
      </main>
    </div>
  )
}

export default App
