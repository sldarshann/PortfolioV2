import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, this would trigger an API call.
    alert(`Thank you for reaching out, ${formData.name}! Your message has been sent.`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" style={{ 
      paddingTop: '8rem', 
      paddingBottom: '4rem', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center',
      width: '100%',
      borderTop: '1px solid rgba(255,255,255,0.05)',
      marginTop: '4rem',
      position: 'relative'
    }}>
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translate(-50%, -50%)', width: '200px', height: '1px', background: 'linear-gradient(90deg, transparent, var(--accent-primary), transparent)' }}></div>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
        gap: '4rem',
        width: '100%',
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 2rem'
      }}>
        
        {/* Left Side: Footer / Info */}
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', textAlign: 'left' }}>
          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '3.5rem', fontWeight: 800, marginBottom: '1.5rem', letterSpacing: '-1px', lineHeight: 1.1 }}>
            Let's build<br />
            <span style={{ background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>something</span><br />
            amazing.
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1.2rem', maxWidth: '400px', lineHeight: 1.6 }}>
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
            <a href="mailto:sldarshan007@gmail.com" style={{ color: '#fff', textDecoration: 'none', transition: 'all 0.3s', fontWeight: 500, fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '1rem' }} onMouseOver={e=>{e.currentTarget.style.color='var(--accent-primary)'; e.currentTarget.children[0].style.background='rgba(132, 0, 255, 0.2)'}} onMouseOut={e=>{e.currentTarget.style.color='#fff'; e.currentTarget.children[0].style.background='rgba(255,255,255,0.05)'}}>
              <span style={{ display: 'inline-flex', padding: '0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', transition: 'background 0.3s' }}>
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              </span>
              sldarshan007@gmail.com
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{ color: '#fff', textDecoration: 'none', transition: 'all 0.3s', fontWeight: 500, fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '1rem' }} onMouseOver={e=>{e.currentTarget.style.color='var(--accent-primary)'; e.currentTarget.children[0].style.background='rgba(132, 0, 255, 0.2)'}} onMouseOut={e=>{e.currentTarget.style.color='#fff'; e.currentTarget.children[0].style.background='rgba(255,255,255,0.05)'}}>
              <span style={{ display: 'inline-flex', padding: '0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', transition: 'background 0.3s' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </span>
              LinkedIn Profile
            </a>
            <a href="https://github.com/sldarshan" target="_blank" rel="noopener noreferrer" style={{ color: '#fff', textDecoration: 'none', transition: 'all 0.3s', fontWeight: 500, fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '1rem' }} onMouseOver={e=>{e.currentTarget.style.color='var(--accent-primary)'; e.currentTarget.children[0].style.background='rgba(132, 0, 255, 0.2)'}} onMouseOut={e=>{e.currentTarget.style.color='#fff'; e.currentTarget.children[0].style.background='rgba(255,255,255,0.05)'}}>
              <span style={{ display: 'inline-flex', padding: '0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', transition: 'background 0.3s' }}>
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </span>
              GitHub Profile
            </a>
          </div>
          
          <footer style={{ marginTop: 'auto', paddingTop: '2rem' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', margin: 0 }}>
              &copy; {new Date().getFullYear()} S L Darshan. All rights reserved.
            </p>
          </footer>
        </div>

        {/* Right Side: Form */}
        <div className="animate-fade-in" style={{ 
          width: '100%', 
          background: 'var(--glass-bg)', 
          backdropFilter: 'blur(20px)',
          border: '1px solid var(--glass-border)',
          borderRadius: '24px',
          padding: '3rem 2.5rem',
          animationDelay: '0.2s',
          animationFillMode: 'both',
          boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
        }}>
          <h3 style={{ fontSize: '1.8rem', fontWeight: 600, marginBottom: '2rem', color: '#fff' }}>
            Send a Message
          </h3>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label htmlFor="name" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Name</label>
              <input 
                type="text" 
                id="name" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
                placeholder="Your full name"
                style={{
                  width: '100%',
                  padding: '0.85rem 1rem',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  background: 'rgba(0,0,0,0.4)',
                  color: '#fff',
                  outline: 'none',
                  fontFamily: 'inherit',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => { e.target.style.borderColor = 'var(--accent-primary)'; e.target.style.background = 'rgba(0,0,0,0.6)'; }}
                onBlur={(e) => { e.target.style.borderColor = 'rgba(255, 255, 255, 0.08)'; e.target.style.background = 'rgba(0,0,0,0.4)'; }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label htmlFor="email" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Email Address</label>
              <input 
                type="email" 
                id="email" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
                placeholder="Your email address"
                style={{
                  width: '100%',
                  padding: '0.85rem 1rem',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  background: 'rgba(0,0,0,0.4)',
                  color: '#fff',
                  outline: 'none',
                  fontFamily: 'inherit',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => { e.target.style.borderColor = 'var(--accent-primary)'; e.target.style.background = 'rgba(0,0,0,0.6)'; }}
                onBlur={(e) => { e.target.style.borderColor = 'rgba(255, 255, 255, 0.08)'; e.target.style.background = 'rgba(0,0,0,0.4)'; }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label htmlFor="message" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Description / Enquiry</label>
              <textarea 
                id="message" 
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                required
                rows={5}
                placeholder="How can I help you?"
                style={{
                  width: '100%',
                  padding: '0.85rem 1rem',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  background: 'rgba(0,0,0,0.4)',
                  color: '#fff',
                  outline: 'none',
                  fontFamily: 'inherit',
                  resize: 'vertical',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => { e.target.style.borderColor = 'var(--accent-primary)'; e.target.style.background = 'rgba(0,0,0,0.6)'; }}
                onBlur={(e) => { e.target.style.borderColor = 'rgba(255, 255, 255, 0.08)'; e.target.style.background = 'rgba(0,0,0,0.4)'; }}
              ></textarea>
            </div>

            <button type="submit" style={{
              marginTop: '1rem',
              padding: '1rem',
              borderRadius: '12px',
              background: 'var(--accent-primary)',
              color: '#fff',
              fontWeight: 600,
              border: 'none',
              cursor: 'pointer',
              fontSize: '1.05rem',
              transition: 'background 0.3s ease, transform 0.2s ease',
              textShadow: '0 1px 2px rgba(0,0,0,0.2)',
              boxShadow: '0 4px 15px rgba(132, 0, 255, 0.3)'
            }}
            onMouseOver={(e) => { e.target.style.background = 'var(--accent-secondary)'; e.target.style.transform = 'translateY(-2px)'; }}
            onMouseOut={(e) => { e.target.style.background = 'var(--accent-primary)'; e.target.style.transform = 'translateY(0)'; }}
            onMouseDown={(e) => e.target.style.transform = 'translateY(1px)'}
            >
              Send Message
            </button>

          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;
