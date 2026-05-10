import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import jobsData from '../data/jobs.json';

function getInitials(company) {
  return company.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
}

export default function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [applied, setApplied] = useState(false);
  const job = jobsData.find((j) => j.id === Number(id));

  if (!job) return (
    <div className="page" style={{ textAlign: 'center', paddingTop: '80px' }}>
      <h2>Job not found.</h2>
      <button className="btn-primary" style={{ marginTop: '24px' }} onClick={() => navigate('/jobs')}>Back to Jobs</button>
    </div>
  );

  return (
    <div className="page">
      <button className="detail-back" onClick={() => navigate('/jobs')}>← Back to all jobs</button>
      <div className="detail-layout">
        <div className="detail-main">
          <div className="detail-hero">
            <div className="detail-logo">{getInitials(job.company)}</div>
            <div className="detail-title">
              <h1>{job.title}</h1>
              <p className="detail-company">{job.company} · {job.location}</p>
            </div>
          </div>
          <div className="detail-tags">
            {job.tags.includes('Remote') && <span className="tag tag-remote">Remote</span>}
            {job.tags.includes('Full-Time') && <span className="tag tag-fulltime">Full-Time</span>}
          </div>
          <div className="detail-section">
            <h3>About the Role</h3>
            <p>{job.description}</p>
          </div>
          <div className="detail-section">
            <h3>Responsibilities</h3>
            <ul>{job.responsibilities.map((item, i) => <li key={i}>{item}</li>)}</ul>
          </div>
          <div className="detail-section">
            <h3>Requirements</h3>
            <ul>{job.requirements.map((item, i) => <li key={i}>{item}</li>)}</ul>
          </div>
        </div>
        <aside className="detail-sidebar">
          <div className="sidebar-card">
            <h4>Salary</h4>
            <p className="sidebar-salary">{job.salary}</p>
            <div className="sidebar-meta">
              <div className="sidebar-meta-item"><span className="meta-label">Job Type</span><span className="meta-value">{job.type}</span></div>
              <div className="sidebar-meta-item"><span className="meta-label">Location</span><span className="meta-value">{job.location}</span></div>
              <div className="sidebar-meta-item"><span className="meta-label">Company</span><span className="meta-value">{job.company}</span></div>
            </div>
            <button className={`apply-btn ${applied ? 'success' : 'idle'}`} onClick={() => setApplied(true)} disabled={applied}>
              {applied ? <span className="success-msg">✓ Application Sent!</span> : 'Apply Now'}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}