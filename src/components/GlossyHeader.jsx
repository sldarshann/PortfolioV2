import React, { useState, useEffect } from 'react';
import { StaggeredMenu } from './StaggeredMenu';
import './GlossyHeader.css';

const GlossyHeader = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Home', link: '#home' },
    { label: 'Experience', link: '#experience' },
    { label: 'Education', link: '#education' },
    { label: 'Skills', link: '#skills' },
    { label: 'Achievements', link: '#achievements' },
    { label: 'Contact', link: '#contact' }
  ];

  const socialItems = [
    { label: 'LinkedIn', link: '#' },
    { label: 'GitHub', link: '#' },
    { label: 'Email', link: 'mailto:sldarshan007@gmail.com' }
  ];

  const handleNavClick = (e, link) => {
    e.preventDefault();
    const target = document.querySelector(link);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header 
        className={`glossy-header ${scrolled ? 'scrolled' : ''}`}
      >
        <div className="header-container">
          <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="logo">
            S L Darshan.
          </a>
          
          <nav className="desktop-nav">
            {menuItems.map((item) => (
              <a 
                key={item.label} 
                href={item.link} 
                onClick={(e) => handleNavClick(e, item.link)}
                className="nav-link"
              >
                {item.label}
              </a>
            ))}
          </nav>
          
          <div className="mobile-menu-wrapper">
             <StaggeredMenu 
              items={menuItems} 
              socialItems={socialItems} 
              isFixed={true} 
            />
          </div>
        </div>
      </header>
    </>
  );
};

export default GlossyHeader;
