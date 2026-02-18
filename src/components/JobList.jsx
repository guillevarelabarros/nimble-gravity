import JobItem from './JobItem'
import './JobList.css'

function JobList({ jobs, candidateData }) {
  if (!jobs || jobs.length === 0) {
    return (
      <div className="empty-state">
        <p>No positions available at the moment.</p>
      </div>
    )
  }

  return (
    <div className="jobs-container">
      <div className="jobs-grid">
        {jobs.map((job) => (
          <JobItem key={job.id} job={job} candidateData={candidateData} />
        ))}
      </div>
    </div>
  )
}

export default JobList
