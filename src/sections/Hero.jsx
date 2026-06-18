import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Hero = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-text', 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" ref={containerRef} style={{ minHeight: 'calc(100vh - 5rem)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      <div style={{ position: 'absolute', top: '20%', left: '10%', width: '300px', height: '300px', background: 'var(--accent-primary)', filter: 'blur(150px)', borderRadius: '50%', opacity: 0.4, zIndex: -1 }}></div>
      <div style={{ position: 'absolute', bottom: '20%', right: '10%', width: '300px', height: '300px', background: 'var(--accent-secondary)', filter: 'blur(150px)', borderRadius: '50%', opacity: 0.3, zIndex: -1 }}></div>
      
      <div style={{ textAlign: 'center', zIndex: 1 }}>
        <p className="hero-text" style={{ fontSize: '1.5rem', color: 'var(--accent-primary)', marginBottom: '1rem', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: 600, margin: '0 0 1rem 0' }}>Hello, I'm</p>
        <h1 className="hero-text" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', fontWeight: 800, marginBottom: '1rem', lineHeight: 1.1, letterSpacing: '-2px' }}>
          S L <span style={{ background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Darshan</span>
        </h1>
        <p className="hero-text" style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 2.5rem auto' }}>
          Results-driven Software Engineer &amp; Developer passionate about AI, ML, and building stunning full-stack web applications.
        </p>
        
        <div className="hero-text" style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button
            onClick={() => scrollTo('#experience')}
            style={{ padding: '0.8rem 2rem', background: 'var(--text-primary)', color: 'var(--bg-main)', border: 'none', borderRadius: '30px', fontWeight: 600, fontSize: '1rem', transition: 'transform 0.2s', cursor: 'pointer', display: 'inline-block' }}
            onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            View More
          </button>
          <button
            onClick={() => scrollTo('#contact')}
            style={{ padding: '0.8rem 2rem', background: 'transparent', color: 'var(--text-primary)', border: '1px solid var(--text-secondary)', borderRadius: '30px', fontWeight: 600, fontSize: '1rem', transition: 'all 0.2s', cursor: 'pointer', display: 'inline-block' }}
            onMouseOver={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.borderColor = 'var(--text-primary)'; }}
            onMouseOut={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'var(--text-secondary)'; }}
          >
            Contact Me
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
