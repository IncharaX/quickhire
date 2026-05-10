import { useNavigate } from 'react-router-dom';

function getInitials(company) {
  return company.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
}

export default function JobCard({ job }) {
  const navigate = useNavigate();
  return (
    <div className="job-card" onClick={() => navigate(`/jobs/${job.id}`)}>
      <div className="job-card-top">
        <div className="company-logo">{getInitials(job.company)}</div>
        <div className="job-card-tags">
          {job.tags.includes('Remote') && <span className="tag tag-remote">Remote</span>}
          {job.tags.includes('Full-Time') && <span className="tag tag-fulltime">Full-Time</span>}
        </div>
      </div>
      <h3>{job.title}</h3>
      <p className="company-name">{job.company}</p>
      <div className="job-card-footer">
        <span className="salary">{job.salary}</span>
        <button className="arrow-btn" aria-label="View job">→</button>
      </div>
    </div>
  );
}