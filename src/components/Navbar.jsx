import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <span>Quick</span>Hire
      </div>
      <div className="navbar-links">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink>
        <NavLink to="/jobs" className={({ isActive }) => isActive ? 'active' : ''}>Browse Jobs</NavLink>
      </div>
    </nav>
  );
}