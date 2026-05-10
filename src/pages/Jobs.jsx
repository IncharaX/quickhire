import { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import JobCard from '../components/JobCard';
import jobsData from '../data/jobs.json';

const FILTERS = ['All', 'Remote', 'Full-Time'];

export default function Jobs() {
  const location = useLocation();
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    if (location.state?.search) setSearch(location.state.search);
  }, [location.state]);

  const filteredJobs = useMemo(() => {
    return jobsData.filter((job) => {
      const matchesSearch = search.trim() === '' ||
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.company.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = activeFilter === 'All' || job.tags.includes(activeFilter);
      return matchesSearch && matchesFilter;
    });
  }, [search, activeFilter]);

  return (
    <div className="page">
      <div className="jobs-header">
        <h2>Open Positions</h2>
        <span className="jobs-count">{filteredJobs.length} job{filteredJobs.length !== 1 ? 's' : ''} found</span>
      </div>
      <div className="home-search" style={{ margin: '0 0 24px', maxWidth: '100%' }}>
        <input
          type="text"
          placeholder="Search by title or company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <button className="btn-outline" style={{ padding: '8px 16px', fontSize: '13px' }} onClick={() => setSearch('')}>
            Clear
          </button>
        )}
      </div>
      <div className="filter-bar">
        {FILTERS.map((filter) => (
          <button key={filter} className={`filter-btn ${activeFilter === filter ? 'active' : ''}`} onClick={() => setActiveFilter(filter)}>
            {filter}
          </button>
        ))}
      </div>
      <div className="jobs-grid">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => <JobCard key={job.id} job={job} />)
        ) : (
          <div className="no-results">
            <p>🔍</p>
            <h3>No jobs found</h3>
            <p style={{ fontSize: '14px', marginTop: '8px' }}>Try a different search term or filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}