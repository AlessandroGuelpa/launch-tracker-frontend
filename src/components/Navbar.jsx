import { NavLink } from "react-router-dom";

const linkClass = ({ isActive }) => "nav-link" + (isActive ? " active" : "");

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="brand">
          <span className="brand-orbit" aria-hidden="true" />
          LAUNCH<span className="brand-accent">TRACKER</span>
        </NavLink>
        <nav className="nav-links">
          <NavLink to="/" end className={linkClass}>Mission Control</NavLink>
          <NavLink to="/launches" className={linkClass}>Launches</NavLink>
          <NavLink to="/stats" className={linkClass}>Stats</NavLink>
        </nav>
      </div>
    </header>
  );
}