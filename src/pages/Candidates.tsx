import { useState } from 'react'
import { Search } from 'lucide-react'
import { EmptyState } from '../components/ui/EmptyState'
import { PageHeader } from '../components/ui/PageHeader'

const candidates = [
  { name: 'Priya Sharma', role: 'Senior .NET Developer', location: 'Bengaluru', experience: '5 years', skills: ['C#', '.NET', 'SQL'] },
  { name: 'Rahul Mehta', role: 'Financial Analyst', location: 'Mumbai', experience: '7 years', skills: ['Finance', 'Risk', 'Excel'] },
  { name: 'Ananya Iyer', role: 'Product Manager', location: 'Chennai', experience: '6 years', skills: ['Product', 'Agile', 'SaaS'] },
  { name: 'Vikram Singh', role: 'DevOps Engineer', location: 'Hyderabad', experience: '4 years', skills: ['Azure', 'Docker', 'CI/CD'] },
]

export default function Candidates() {
  const [query, setQuery] = useState('')
  const filteredCandidates = candidates.filter((candidate) =>
    `${candidate.name} ${candidate.role} ${candidate.location} ${candidate.skills.join(' ')}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  )

  return (
    <div className="page-content">
      <PageHeader
        actions={<span className="demo-badge">Illustrative sample data</span>}
        description="Browse candidate profiles and their skills in one organized directory."
        eyebrow="Talent database"
        title="Candidates"
      />
      <div className="filter-bar">
        <label className="table-search">
          <Search aria-hidden="true" size={16} />
          <input
            aria-label="Search candidates"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search candidates..."
            value={query}
          />
        </label>
        <span className="result-count">{filteredCandidates.length} sample profiles</span>
      </div>
      <section aria-label="Sample candidates" className="panel data-panel">
        {filteredCandidates.length > 0 ? (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Candidate</th><th>Designation</th><th>Location</th><th>Experience</th><th>Skills</th></tr></thead>
              <tbody>
                {filteredCandidates.map((candidate) => (
                  <tr key={candidate.name}>
                    <td><span className="table-primary"><span aria-hidden="true" className="mini-avatar">{candidate.name.split(' ').map((part) => part[0]).join('')}</span><strong>{candidate.name}</strong></span></td>
                    <td>{candidate.role}</td><td>{candidate.location}</td><td>{candidate.experience}</td>
                    <td><span className="skill-list">{candidate.skills.map((skill) => <span key={skill}>{skill}</span>)}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState compact description="Try searching for a different name, role, location, or skill." icon={Search} title="No candidates match your search" />
        )}
      </section>
      <p className="page-footnote">Candidate profiles shown are sample records for visual demonstration only.</p>
    </div>
  )
}
