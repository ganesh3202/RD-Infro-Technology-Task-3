import React from 'react';
import { Terminal, Github, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div className="container" style={styles.footerContainer}>
        {/* Brand */}
        <div style={styles.brandSec}>
          <div style={styles.logoWrapper}>
            <Terminal size={22} color="var(--color-orange)" />
            <span style={styles.logoText}>
              Java<span style={{ color: 'var(--color-orange)' }}>Verse</span>
            </span>
          </div>
          <p style={styles.brandDesc}>
            The ultimate interactive playground and learning roadmap to master Java programming from beginner variables to advanced Spring Boot microservices.
          </p>
        </div>

        {/* Links Grid */}
        <div style={styles.linksGrid}>
          <div>
            <h4 style={styles.linkTitle}>Platform</h4>
            <ul style={styles.linkList}>
              <li><a href="/courses" style={styles.footerLink}>Courses</a></li>
              <li><a href="/roadmap" style={styles.footerLink}>Roadmap</a></li>
              <li><a href="/practice" style={styles.footerLink}>Code Playground</a></li>
              <li><a href="/projects" style={styles.footerLink}>Java Projects</a></li>
            </ul>
          </div>
          <div>
            <h4 style={styles.linkTitle}>Developer</h4>
            <ul style={styles.linkList}>
              <li><a href="/my-learning" style={styles.footerLink}>Student Dashboard</a></li>
              <li><a href="/profile" style={styles.footerLink}>Profile & Badges</a></li>
              <li><a href="/admin" style={styles.footerLink}>Instructor Console</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div style={styles.bottomSec}>
        <div className="container" style={styles.bottomContainer}>
          <span style={styles.copy}>
            &copy; {new Date().getFullYear()} JavaVerse. All rights reserved.
          </span>
          <span style={styles.developerCredit}>
            Made with <Heart size={14} color="#ef4444" fill="#ef4444" style={{ display: 'inline', verticalAlign: 'middle' }} /> for Java Developers.
          </span>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    background: '#04060d',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    padding: '60px 0 0 0',
    marginTop: 'auto',
    flexShrink: 0,
  },
  footerContainer: {
    display: 'grid',
    gridTemplateColumns: '2fr 2fr',
    gap: '40px',
    paddingBottom: '40px',
  },
  brandSec: {
    maxWidth: '400px',
  },
  logoWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '16px',
  },
  logoText: {
    fontSize: '1.25rem',
    fontWeight: '800',
    letterSpacing: '0.5px',
  },
  brandDesc: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
  },
  linksGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '24px',
  },
  linkTitle: {
    fontSize: '0.95rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
    marginBottom: '16px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  linkList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  footerLink: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    transition: 'color 0.2s ease',
  },
  bottomSec: {
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    padding: '24px 0',
    background: '#020307',
  },
  bottomContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px',
  },
  copy: {
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
  },
  developerCredit: {
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
  },
};

// Add desktop/mobile adjustments for footer
const footerMedia = `
  @media (max-width: 768px) {
    footer [style*="footerContainer"] {
      grid-template-columns: 1fr !important;
      gap: 30px !important;
    }
  }
`;

if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.innerText = footerMedia;
  document.head.appendChild(styleSheet);
}

export default Footer;
