import { NavLink } from 'react-router-dom';
import { getStoredToken, setStoredToken } from '../api/client';

export default function Navbar() {
  const hasToken = Boolean(getStoredToken());

  const handleLogout = () => {
    setStoredToken('');
    window.location.href = '/';
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <NavLink to="/" className="brand">
          TaskFlow Portal
        </NavLink>
        <nav className="nav-links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            All Tasks
          </NavLink>
          <NavLink to="/create" className={({ isActive }) => (isActive ? 'active' : '')}>
            + New Task
          </NavLink>
          {hasToken && (
            <button type="button" className="btn btn-outline" onClick={handleLogout}>
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
