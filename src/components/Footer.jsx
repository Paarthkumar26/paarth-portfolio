import React from 'react';

const Footer = () => {
  return (
    <footer style={{ padding: '3rem 0', borderTop: '1px solid var(--border-light)', background: '#fff' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div className="logo" style={{ fontSize: '1.25rem', color: 'var(--text-main)' }}>
          <div className="logo-dot"></div>
          PAARTH KUMAR
        </div>
        <p className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          &copy; {new Date().getFullYear()} All metrics reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
