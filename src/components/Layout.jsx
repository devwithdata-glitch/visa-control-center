import React, { useState, useContext } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Menu, X, ShieldCheck } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import './Layout.css';
import './Layout.css';

const Layout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Scam Radar', path: '/scam-radar' },
    { name: 'Visa Wiki', path: '/visa-wiki' },
    { name: 'Opportunity Lab', path: '/opportunity-lab' },
    { name: 'About', path: '/about' }
  ];

  return (
    <div className="layout">
      <header className="navbar glass">
        <div className="container nav-container">
          <NavLink to="/" className="brand">
            <ShieldCheck className="brand-icon" size={32} />
            <div className="brand-text">
              <span className="brand-name">Visa Control Center</span>
              <span className="brand-tagline">Stop scams. Get informed.</span>
            </div>
          </NavLink>

          <nav className="nav-menu desktop-nav">
            {navLinks.map((link) => (
              <NavLink 
                key={link.name} 
                to={link.path} 
                className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
              >
                {link.name}
              </NavLink>
            ))}
            
            <div className="auth-links">
              {user ? (
                <>
                  <span className="user-badge">{user.role}</span>
                  <button onClick={handleLogout} className="btn-secondary nav-btn">Logout</button>
                </>
              ) : (
                <>
                  <NavLink to="/login" className="nav-link">Login</NavLink>
                  <NavLink to="/register" className="btn-primary nav-btn">Register</NavLink>
                </>
              )}
            </div>
          </nav>

          <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle menu">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="mobile-nav glass">
            {navLinks.map((link) => (
              <NavLink 
                key={link.name} 
                to={link.path} 
                className={({ isActive }) => isActive ? 'mobile-nav-link active' : 'mobile-nav-link'}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        )}
      </header>

      <main className="main-content">
        <div className="container">
          <Outlet />
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <p className="footer-text">
            Built by a Data Analyst to clean up the visa industry. Informational only, not legal advice. 
            Always cross-check with official government websites.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
