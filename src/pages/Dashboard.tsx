import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  FileText,
  Info,
  Upload,
  Users,
  UserRoundPlus,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { EmptyState } from '../components/ui/EmptyState'
import { PageHeader } from '../components/ui/PageHeader'

const recruitmentOverview = [
  { month: 'Jul', candidates: 36 },
  { month: 'Aug', candidates: 48 },
  { month: 'Sep', candidates: 43 },
  { month: 'Oct', candidates: 61 },
  { month: 'Nov', candidates: 74 },
  { month: 'Dec', candidates: 82 },
]

const metrics = [
  { label: 'Total jobs', value: '24', detail: 'Across all departments', icon: BriefcaseBusiness, tone: 'blue' },
  { label: 'Active jobs', value: '18', detail: 'Open for applications', icon: CheckCircle2, tone: 'teal' },
  { label: 'Total candidates', value: '1,284', detail: 'In the talent database', icon: Users, tone: 'violet' },
  { label: 'Uploaded resumes', value: '892', detail: 'Across recent hiring', icon: FileText, tone: 'amber' },
]

const recentJobs = [
  { title: 'Senior .NET Developer', department: 'Technology', location: 'Bengaluru', applicants: 48, status: 'Active' },
  { title: 'Financial Risk Analyst', department: 'Risk & Compliance', location: 'Mumbai', applicants: 31, status: 'Active' },
  { title: 'Product Manager', department: 'Product', location: 'Chennai', applicants: 0, status: 'Draft' },
]

const recentCandidates = [
  { name: 'Priya Sharma', role: 'Senior .NET Developer', location: 'Bengaluru', added: 'Today' },
  { name: 'Rahul Mehta', role: 'Financial Analyst', location: 'Mumbai', added: 'Yesterday' },
  { name: 'Ananya Iyer', role: 'Product Manager', location: 'Chennai', added: '2 days ago' },
]

const quickActions = [
  { label: 'Browse jobs', detail: 'Review sample openings', to: '/jobs', icon: BriefcaseBusiness, tone: 'blue' },
  { label: 'Explore candidates', detail: 'Review sample profiles', to: '/candidates', icon: UserRoundPlus, tone: 'violet' },
  { label: 'Review resumes', detail: 'Open resume management', to: '/resumes', icon: Upload, tone: 'teal' },
]

export default function Dashboard() {
  return (
    <div className="page-content">
      <PageHeader
        actions={<span className="demo-badge">Illustrative sample data</span>}
        description="A clear view of your hiring activity and recruitment pipeline."
        eyebrow="Recruitment overview"
        title="Your hiring at a glance"
      />

      <section aria-label="Illustrative recruitment metrics" className="stat-grid">
        {metrics.map(({ detail, icon: Icon, label, tone, value }) => (
          <article className="stat-card" key={label}>
            <div aria-hidden="true" className={`stat-icon ${tone}`}><Icon size={19} strokeWidth={1.8} /></div>
            <div className="stat-copy">
              <p>{label}</p>
              <strong>{value}</strong>
              <span>{detail}</span>
            </div>
          </article>
        ))}
      </section>

      <section className="dashboard-grid">
        <article className="panel overview-panel">
          <div className="panel-header">
            <div><h3>Recruitment overview</h3><p>Illustrative candidate activity over six months</p></div>
            <span className="chart-legend"><i /> Candidates</span>
          </div>
          <div className="chart-wrap">
            <ResponsiveContainer height="100%" width="100%">
              <AreaChart data={recruitmentOverview} margin={{ top: 12, right: 12, left: -18, bottom: 0 }}>
                <defs>
                  <linearGradient id="candidateFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#3676d6" stopOpacity={0.18} />
                    <stop offset="100%" stopColor="#3676d6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="3 5" vertical={false} />
                <XAxis axisLine={false} dataKey="month" tick={{ fontSize: 11, fill: 'var(--text-subtle)' }} tickLine={false} />
                <YAxis axisLine={false} tick={{ fontSize: 11, fill: 'var(--text-subtle)' }} tickLine={false} />
                <Tooltip />
                <Area dataKey="candidates" fill="url(#candidateFill)" stroke="#3676d6" strokeWidth={2.5} type="monotone" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="panel quick-actions">
          <div className="panel-header">
            <div><h3>Quick actions</h3><p>Jump into your workspace</p></div>
          </div>
          <div className="quick-action-list">
            {quickActions.map(({ detail, icon: Icon, label, to, tone }) => (
              <Link className="quick-action" key={label} to={to}>
                <span aria-hidden="true" className={`quick-icon ${tone}`}><Icon size={18} strokeWidth={1.8} /></span>
                <span className="quick-action-copy"><strong>{label}</strong><small>{detail}</small></span>
                <ArrowRight aria-hidden="true" className="quick-arrow" size={16} />
              </Link>
            ))}
          </div>
          <div className="demo-note"><span aria-hidden="true" /> Preview environment · no live data</div>
        </article>
      </section>

      <section className="dashboard-grid lower-grid">
        <article className="panel data-panel">
          <div className="panel-header">
            <div><h3>Recent jobs</h3><p>Sample openings for demonstration</p></div>
            <Link className="text-link" to="/jobs">View jobs <ArrowRight size={14} /></Link>
          </div>
          {recentJobs.length > 0 ? (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Position</th><th>Location</th><th>Applicants</th><th>Status</th></tr></thead>
                <tbody>
                  {recentJobs.map((job) => (
                    <tr key={job.title}>
                      <td><strong>{job.title}</strong><span className="cell-subtitle">{job.department}</span></td>
                      <td>{job.location}</td>
                      <td>{job.applicants}</td>
                      <td><span className={`status ${job.status.toLowerCase()}`}>{job.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState compact description="New openings will appear here." icon={BriefcaseBusiness} title="No recent jobs" />
          )}
        </article>

        <article className="panel data-panel">
          <div className="panel-header">
            <div><h3>Recent candidates</h3><p>Sample profiles for demonstration</p></div>
            <Link className="text-link" to="/candidates">View all <ArrowRight size={14} /></Link>
          </div>
          {recentCandidates.length > 0 ? (
            <div className="candidate-list">
              {recentCandidates.map((candidate) => (
                <div className="candidate-row" key={candidate.name}>
                  <span aria-hidden="true" className="mini-avatar">{candidate.name.split(' ').map((part) => part[0]).join('')}</span>
                  <span className="candidate-copy"><strong>{candidate.name}</strong><small>{candidate.role} · {candidate.location}</small></span>
                  <span className="candidate-date">{candidate.added}</span>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState compact description="New profiles will appear here." icon={Users} title="No recent candidates" />
          )}
        </article>
      </section>

      <div className="dashboard-footnote"><Info aria-hidden="true" size={14} /> All metrics and records on this page are illustrative sample data.</div>
    </div>
  )
}
