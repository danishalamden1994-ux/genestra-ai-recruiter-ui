import { useState } from 'react'
import { FileText, UploadCloud } from 'lucide-react'
import { EmptyState } from '../components/ui/EmptyState'
import { PageHeader } from '../components/ui/PageHeader'

const sampleResumes = [
  { name: 'priya-sharma-resume.pdf', candidate: 'Priya Sharma', status: 'Processed', size: '1.2 MB' },
  { name: 'rahul-mehta-cv.docx', candidate: 'Rahul Mehta', status: 'Processing', size: '840 KB' },
  { name: 'ananya-iyer-profile.pdf', candidate: 'Ananya Iyer', status: 'Processed', size: '1.6 MB' },
]

export default function Resumes() {
  const [files, setFiles] = useState<File[]>([])

  const selectFiles = (fileList: FileList | null) => {
    if (fileList) setFiles(Array.from(fileList))
  }

  return (
    <div className="page-content">
      <PageHeader
        actions={<span className="demo-badge">Illustrative sample data</span>}
        description="Review resume records and prepare files for a future connected workflow."
        eyebrow="Document management"
        title="Resume Management"
      />
      <div className="resume-notice">
        <strong>Preview only.</strong> Selecting files displays a local preview in this browser; files are not uploaded or stored.
      </div>
      <section className="upload-grid">
        <div className="upload-panel">
          <label
            className="dropzone"
            htmlFor="resume-files"
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault()
              selectFiles(event.dataTransfer.files)
            }}
          >
            <input
              accept=".pdf,.docx"
              className="visually-hidden"
              id="resume-files"
              multiple
              onChange={(event) => selectFiles(event.target.files)}
              type="file"
            />
            <span aria-hidden="true" className="upload-icon"><UploadCloud size={23} /></span>
            <strong>Choose resume files</strong>
            <span>or drag PDF and DOCX files here</span>
            <small>Files remain on this device and are not sent to a server.</small>
          </label>
          {files.length > 0 && (
            <div className="selected-files" aria-live="polite">
              <strong>{files.length} file{files.length === 1 ? '' : 's'} selected for local preview</strong>
              {files.map((file) => (
                <div className="queue-item" key={`${file.name}-${file.lastModified}`}>
                  <FileText aria-hidden="true" size={17} />
                  <span><strong>{file.name}</strong><small>{(file.size / 1024).toFixed(0)} KB · Not uploaded</small></span>
                </div>
              ))}
            </div>
          )}
        </div>
        <aside className="panel upload-aside">
          <span aria-hidden="true" className="upload-aside-icon"><FileText size={20} /></span>
          <h3>Resume workflow</h3>
          <p>Resume upload, storage, and processing will be enabled when backend integration is introduced.</p>
          <div className="workflow-step"><span>01</span><div><strong>Select a file</strong><small>Preview stays in your browser</small></div></div>
          <div className="workflow-step"><span>02</span><div><strong>Connect the workspace</strong><small>Backend integration is not enabled</small></div></div>
        </aside>
      </section>
      <section className="panel data-panel recent-resumes">
        <div className="panel-header">
          <div><h3>Recent resume records</h3><p>Sample records for layout demonstration</p></div>
          <span className="table-meta">Sample data</span>
        </div>
        {sampleResumes.length > 0 ? (
          <div className="table-wrap">
            <table>
              <thead><tr><th>File name</th><th>Candidate</th><th>Status</th><th>Size</th></tr></thead>
              <tbody>
                {sampleResumes.map((resume) => (
                  <tr key={resume.name}>
                    <td><span className="table-primary"><span aria-hidden="true" className="file-icon"><FileText size={16} /></span><strong>{resume.name}</strong></span></td>
                    <td>{resume.candidate}</td>
                    <td><span className={`status ${resume.status.toLowerCase()}`}>{resume.status}</span></td>
                    <td>{resume.size}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState compact description="Uploaded resumes will appear here." icon={FileText} title="No resume records yet" />
        )}
      </section>
      <p className="page-footnote">All resume records shown are illustrative; no resume data is being processed.</p>
    </div>
  )
}
