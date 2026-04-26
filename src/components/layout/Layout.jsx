import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Menu, X, ShieldCheck, BookmarkCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './Layout.css';

const Layout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  const closeMenu = () => setIsMobileMenuOpen(false);
  const toggleMenu = () => setIsMobileMenuOpen(prev => !prev);

  const handleLogout = async () => {
    await logout();
    navigate('/');
    closeMenu();
  };

  const navLinks = [
    { name: 'Home',            path: '/' },
    { name: 'Visa Wiki',       path: '/visa-wiki' },
    { name: 'Opportunity Lab', path: '/opportunity-lab' },
    { name: 'Scam Radar',      path: '/scam-radar' },
    { name: 'About',           path: '/about' },
  ];

  // Derive initials from email for avatar
  const initials = user?.email ? user.email[0].toUpperCase() : '';

  return (
    <div className="layout">
      <header className="navbar">
        <div className="container nav-container">
          <NavLink to="/" className="brand" onClick={closeMenu}>
            <ShieldCheck className="brand-icon" size={28} />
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
                end={link.path === '/'}
                className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
              >
                {link.name}
              </NavLink>
            ))}

            {/* Auth area — hidden while loading to prevent flash */}
            {!loading && (
              <div className="auth-links">
                {user ? (
                  <>
                    <NavLink to="/my-analyses" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} title="My Analyses">
                      <BookmarkCheck size={16} style={{ verticalAlign: 'middle', marginRight: '3px' }} />
                      Saved
                    </NavLink>
                    <div className="user-avatar" title={user.email}>{initials}</div>
                    <button onClick={handleLogout} className="btn btn-secondary nav-btn">Logout</button>
                  </>
                ) : (
                  <>
                    <NavLink to="/login" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Login</NavLink>
                    <NavLink to="/register" className="btn btn-primary nav-btn">Get Started</NavLink>
                  </>
                )}
              </div>
            )}
          </nav>

          <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle menu">
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
          <div className="mobile-nav-inner">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) => isActive ? 'mobile-nav-link active' : 'mobile-nav-link'}
                onClick={closeMenu}
              >
                {link.name}
              </NavLink>
            ))}
            {!loading && (
              <div className="mobile-auth">
                {user ? (
                  <>
                    <span className="mobile-user-info">{user.email}</span>
                    <NavLink to="/my-analyses" className="mobile-nav-link" onClick={closeMenu}>
                      <BookmarkCheck size={15} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
                      My Saved Analyses
                    </NavLink>
                    <button onClick={handleLogout} className="btn btn-secondary mobile-btn">Logout</button>
                  </>
                ) : (
                  <>
                    <NavLink to="/login" className="mobile-nav-link" onClick={closeMenu}>Login</NavLink>
                    <NavLink to="/register" className="btn btn-primary mobile-btn" onClick={closeMenu}>Get Started</NavLink>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <ShieldCheck size={18} className="footer-brand-icon" />
            <span className="footer-brand-name">Visa Control Center</span>
          </div>
          <nav className="footer-links">
            {navLinks.map(link => (
              <NavLink key={link.name} to={link.path} end={link.path === '/'} className="footer-link">{link.name}</NavLink>
            ))}
            <NavLink to="/about" className="footer-link">About</NavLink>
          </nav>
          <p className="footer-disclaimer">
            Not an immigration agency · No upsell · No commissions ·{' '}
            <span style={{ display: 'block', marginTop: '4px' }}>
              For educational use only — always verify with official government sources before making any decision.
            </span>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
