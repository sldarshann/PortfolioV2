import React from 'react';

const Footer = () => {
  return (
    <footer style={{ padding: '4rem 2rem', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.05)', marginTop: '6rem', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translate(-50%, -50%)', width: '200px', height: '1px', background: 'linear-gradient(90deg, transparent, var(--accent-primary), transparent)' }}></div>
      <h2 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '2rem', fontWeight: 800, marginBottom: '1rem', letterSpacing: '-1px' }}>
        <span style={{ background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>S L Darshan.</span>
      </h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>Building the future, one line of code at a time.</p>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '2.5rem' }}>
        <a href="mailto:sldarshan007@gmail.com" style={{ color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.2s', fontWeight: 500 }} onMouseOver={e=>e.target.style.color='var(--accent-primary)'} onMouseOut={e=>e.target.style.color='var(--text-secondary)'}>Email</a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.2s', fontWeight: 500 }} onMouseOver={e=>e.target.style.color='var(--accent-primary)'} onMouseOut={e=>e.target.style.color='var(--text-secondary)'}>LinkedIn</a>
        <a href="https://github.com/sldarshan" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.2s', fontWeight: 500 }} onMouseOver={e=>e.target.style.color='var(--accent-primary)'} onMouseOut={e=>e.target.style.color='var(--text-secondary)'}>GitHub</a>
      </div>
      
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', opacity: 0.6 }}>
        &copy; {new Date().getFullYear()} S L Darshan. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
