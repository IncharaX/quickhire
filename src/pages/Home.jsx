import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  function handleSearch(e) {
    e.preventDefault();
    navigate('/jobs', { state: { search } });
  }

  return (
    <div className="page">
      <div className="home-hero">
        <h1>Find Your <span className="highlight">Dream Job</span> Today.</h1>
        <p>Thousands of entry-level and fresher jobs in tech, design, and beyond — all in one place.</p>
        <form className="home-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search by title, e.g. Designer or Developer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" className="btn-primary">Search</button>
        </form>
        <div className="home-cta">
          <button className="btn-accent" onClick={() => navigate('/jobs')}>Browse All Jobs →</button>
        </div>
        <div className="home-stats">
          <div className="stat-item"><div className="num">6+</div><div className="label">Open Positions</div></div>
          <div className="stat-item"><div className="num">100%</div><div className="label">Free to Apply</div></div>
          <div className="stat-item"><div className="num">3</div><div className="label">Clicks to Apply</div></div>
        </div>
      </div>
    </div>
  );
}