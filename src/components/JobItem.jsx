import { useState } from 'react'
import './JobItem.css'
import { API_BASE_URL, GITHUB_REPO_URL } from '../constants'
import { parseApiError, isValidGitHubUrl, getNetworkErrorMessage } from '../utils/apiHelpers'

function JobItem({ job, candidateData }) {
  const [repoUrl, setRepoUrl] = useState(GITHUB_REPO_URL)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validate URL is not empty
    if (!repoUrl.trim()) {
      setSubmitError('Please enter a repository URL')
      return
    }

    // Validate GitHub URL format
    if (!isValidGitHubUrl(repoUrl)) {
      setSubmitError('Please enter a valid GitHub repository URL (e.g., https://github.com/username/repo)')
      return
    }

    setIsSubmitting(true)
    setSubmitError(null)
    setSubmitSuccess(false)

    try {
      const payload = {
        uuid: candidateData.uuid,
        jobId: job.id,
        candidateId: candidateData.candidateId,
        applicationId: candidateData.applicationId,
        repoUrl: repoUrl.trim(),
      }
      
      console.log('Submitting application:', payload)
      
      const response = await fetch(`${API_BASE_URL}/api/candidate/apply-to-job`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })
      
      console.log('Response status:', response.status)

      // Handle non-OK responses with descriptive API error messages
      if (!response.ok) {
        const apiError = await parseApiError(response)
        throw apiError
      }

      const data = await response.json()

      if (data.ok) {
        setSubmitSuccess(true)
      } else {
        throw new Error('Application submission failed')
      }
    } catch (error) {
      // Handle network errors vs API errors
      const errorMessage = getNetworkErrorMessage(error)
      setSubmitError(errorMessage)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="job-item">
      <h3 className="job-title">{job.title}</h3>
      <form onSubmit={handleSubmit} className="job-form">
        <div className="form-group">
          <label htmlFor={`repo-${job.id}`}>GitHub Repository URL:</label>
          <input
            type="text"
            id={`repo-${job.id}`}
            value={repoUrl}
            onChange={(e) => setRepoUrl(e.target.value)}
            disabled={isSubmitting || submitSuccess}
            placeholder="https://github.com/username/repo"
            className="repo-input"
          />
        </div>
        <button
          type="submit"
          disabled={isSubmitting || submitSuccess}
          className={`submit-button ${submitSuccess ? 'success' : ''}`}
        >
          {isSubmitting ? 'Submitting...' : submitSuccess ? '✓ Applied' : 'Submit'}
        </button>
        {submitError && <p className="error-message">{submitError}</p>}
        {submitSuccess && <p className="success-message">Application submitted successfully!</p>}
      </form>
    </div>
  )
}

export default JobItem
