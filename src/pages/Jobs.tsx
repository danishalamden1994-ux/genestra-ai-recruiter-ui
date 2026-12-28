import { useState } from 'react'
import { BriefcaseBusiness, Filter, Search } from 'lucide-react'
import { EmptyState } from '../components/ui/EmptyState'
import { PageHeader } from '../components/ui/PageHeader'

const jobs = [
  { title: 'Senior .NET Developer', department: 'Technology', location: 'Bengaluru', type: 'Full-time', status: 'Active', applicants: 48 },
  { title: 'Financial Risk Analyst', department: 'Risk & Compliance', location: 'Mumbai', type: 'Full-time', status: 'Active', applicants: 31 },
  { title: 'Product Manager', department: 'Product', location: 'Chennai', type: 'Full-time', status: 'Draft', applicants: 0 },
  { title: 'Recruitment Associate', department: 'Human Resources', location: 'Pune', type: 'Contract', status: 'Closed', applicants: 64 },
]

export default function Jobs() {
  const [query, setQuery] = useState('')
  const filteredJobs = jobs.filter((job) =>
    `${job.title} ${job.department} ${job.location}`.toLowerCase().includes(query.trim().toLowerCase()),
  )

  return (
    <div className="page-content">
      <PageHeader
        actions={<span className="demo-badge">Illustrative sample data</span>}
        description="Explore open roles and hiring activity across your organization."
        eyebrow="Talent acquisition"
        title="Jobs"
      />
      <div className="filter-bar">
        <label className="table-search">
          <Search aria-hidden="true" size={16} />
          <input aria-label="Search jobs" onChange={(event) => setQuery(event.target.value)} placeholder="Search jobs..." value={query} />
        </label>
        <button aria-label="Filters are not available in this stage" className="secondary-button" disabled type="button">
          <Filter aria-hidden="true" size={16} /> Filters
        </button>
      </div>
      <section aria-label="Sample jobs" className="panel data-panel">
        {filteredJobs.length > 0 ? (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Job title</th><th>Department</th><th>Location</th><th>Type</th><th>Applicants</th><th>Status</th></tr></thead>
              <tbody>
                {filteredJobs.map((job) => (
                  <tr key={job.title}>
                    <td><span className="table-primary"><span aria-hidden="true" className="job-icon"><BriefcaseBusiness size={16} /></span><strong>{job.title}</strong></span></td>
                    <td>{job.department}</td><td>{job.location}</td><td>{job.type}</td><td>{job.applicants}</td>
                    <td><span className={`status ${job.status.toLowerCase()}`}>{job.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState
            compact
            description="Try another title, department, or location."
            icon={Search}
            title="No jobs match your search"
          />
        )}
      </section>
      <p className="page-footnote">The listings shown are sample records for visual demonstration only.</p>
    </div>
  )
}
