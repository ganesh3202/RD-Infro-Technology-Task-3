import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Flame, ShieldAlert, BookOpen, Map, Code, FolderGit, Award, Terminal } from 'lucide-react';

const Navbar = ({ streak = 0, badgesCount = 0 }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/', icon: <BookOpen size={18} /> },
    { name: 'Roadmap', path: '/roadmap', icon: <Map size={18} /> },
    { name: 'Courses', path: '/courses', icon: <BookOpen size={18} /> },
    { name: 'Practice', path: '/practice', icon: <Code size={18} /> },
    { name: 'Projects', path: '/projects', icon: <FolderGit size={18} /> },
    { name: 'My Learning', path: '/my-learning', icon: <Award size={18} /> },
    { name: 'Admin', path: '/admin', icon: <ShieldAlert size={18} /> },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="glass-navbar" style={styles.navbar}>
      <div className="container" style={styles.navContainer}>
        {/* Logo */}
        <Link to="/" style={styles.logoLink}>
          <div style={styles.logoWrapper}>
            <Terminal size={24} style={styles.logoIcon} />
            <span style={styles.logoText}>
              Java<span style={{ color: 'var(--color-orange)' }}>Verse</span>
            </span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div style={styles.desktopNav}>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              style={{
                ...styles.navLink,
                color: isActive(link.path) ? 'var(--color-orange)' : 'var(--text-secondary)',
                borderBottom: isActive(link.path) ? '2px solid var(--color-orange)' : '2px solid transparent',
              }}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* User Stats Summary */}
        <div style={styles.statsContainer}>
          <div style={styles.statItem} title="Learning Streak">
            <Flame size={20} color="var(--color-orange)" style={styles.flameIcon} />
            <span style={styles.statVal}>{streak} Days</span>
          </div>
          {badgesCount > 0 && (
            <div style={styles.statItem} title="Achievements Earned">
              <Award size={20} color="var(--color-blue)" />
              <span style={styles.statVal}>{badgesCount}</span>
            </div>
          )}
        </div>

        {/* Mobile Hamburger toggle */}
        <button onClick={toggleMenu} style={styles.mobileToggle}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div style={styles.mobileMenu}>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              style={{
                ...styles.mobileNavLink,
                background: isActive(link.path) ? 'rgba(242, 140, 56, 0.1)' : 'transparent',
                color: isActive(link.path) ? 'var(--color-orange)' : 'var(--text-primary)',
              }}
            >
              {link.icon}
              <span>{link.name}</span>
            </Link>
          ))}
          <div style={styles.mobileStats}>
            <div style={styles.mobileStatItem}>
              <Flame size={20} color="var(--color-orange)" />
              <span>{streak} Days Streak</span>
            </div>
            {badgesCount > 0 && (
              <div style={styles.mobileStatItem}>
                <Award size={20} color="var(--color-blue)" />
                <span>{badgesCount} Achievements</span>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

const styles = {
  navbar: {
    position: 'sticky',
    top: 0,
    zIndex: 90,
    background: 'rgba(5, 8, 17, 0.85)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    height: '70px',
    display: 'flex',
    alignItems: 'center',
  },
  navContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  logoLink: {
    display: 'block',
  },
  logoWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  logoIcon: {
    color: 'var(--color-orange)',
    filter: 'drop-shadow(0 0 8px rgba(242, 140, 56, 0.5))',
  },
  logoText: {
    fontSize: '1.4rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
    letterSpacing: '0.5px',
  },
  desktopNav: {
    display: 'flex',
    gap: '24px',
  },
  navLink: {
    fontSize: '0.95rem',
    fontWeight: '500',
    padding: '24px 0',
    transition: 'all 0.2s ease',
  },
  statsContainer: {
    display: 'flex',
    gap: '16px',
    alignItems: 'center',
  },
  statItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    background: 'rgba(255, 255, 255, 0.04)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    padding: '6px 12px',
    borderRadius: '20px',
  },
  statVal: {
    fontSize: '0.85rem',
    fontWeight: '600',
  },
  flameIcon: {
    animation: 'pulse 1.5s infinite alternate',
  },
  mobileToggle: {
    display: 'none',
    background: 'none',
    border: 'none',
    color: 'var(--text-primary)',
    cursor: 'pointer',
  },
  mobileMenu: {
    position: 'absolute',
    top: '70px',
    left: 0,
    width: '100%',
    background: 'var(--bg-secondary)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    zIndex: 100,
  },
  mobileNavLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px',
    borderRadius: '8px',
    fontWeight: '500',
  },
  mobileStats: {
    display: 'flex',
    justifyContent: 'space-around',
    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
    paddingTop: '12px',
    marginTop: '6px',
  },
  mobileStatItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '0.85rem',
  },
  // Responsive display adjustments (handled programmatically or via media queries)
};

// Add desktop/mobile display media query override
const mediaStyles = `
  @media (max-width: 900px) {
    .glass-navbar [style*="desktopNav"] {
      display: none !important;
    }
    .glass-navbar [style*="statsContainer"] {
      display: none !important;
    }
    .glass-navbar [style*="mobileToggle"] {
      display: block !important;
    }
  }
`;

if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.innerText = mediaStyles;
  document.head.appendChild(styleSheet);
}

export default Navbar;
