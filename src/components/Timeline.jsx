import React, { useRef } from 'react';
import { gsap } from 'gsap';
import './Timeline.css';

const TimelineItem = ({ item, index, effect }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (effect === 'chromagrid') {
      cardRef.current.style.setProperty('--mouse-x', `${x}px`);
      cardRef.current.style.setProperty('--mouse-y', `${y}px`);
    } else if (effect === 'magicbento') {
      const relativeX = (x / rect.width) * 100;
      const relativeY = (y / rect.height) * 100;
      cardRef.current.style.setProperty('--glow-x', `${relativeX}%`);
      cardRef.current.style.setProperty('--glow-y', `${relativeY}%`);
      cardRef.current.style.setProperty('--glow-intensity', '1');
      cardRef.current.style.setProperty('--glow-radius', '300px');
      cardRef.current.style.setProperty('--glow-color', '132, 0, 255');
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;
      
      gsap.to(cardRef.current, {
        rotateX,
        rotateY,
        duration: 0.1,
        ease: 'power2.out',
        transformPerspective: 1000
      });
    }
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    if (effect === 'magicbento') {
      cardRef.current.style.setProperty('--glow-intensity', '0');
      gsap.to(cardRef.current, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.3,
        ease: 'power2.out'
      });
    }
  };

  const handleClick = (e) => {
    if (effect !== 'magicbento' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const maxDistance = Math.max(
      Math.hypot(x, y), Math.hypot(x - rect.width, y),
      Math.hypot(x, y - rect.height), Math.hypot(x - rect.width, y - rect.height)
    );

    const ripple = document.createElement('div');
    ripple.style.cssText = `
      position: absolute;
      width: ${maxDistance * 2}px;
      height: ${maxDistance * 2}px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(132, 0, 255, 0.4) 0%, rgba(132, 0, 255, 0.2) 30%, transparent 70%);
      left: ${x - maxDistance}px;
      top: ${y - maxDistance}px;
      pointer-events: none;
      z-index: 1000;
    `;
    
    cardRef.current.appendChild(ripple);
    
    gsap.fromTo(ripple, 
      { scale: 0, opacity: 1 }, 
      { scale: 1, opacity: 0, duration: 0.8, ease: 'power2.out', onComplete: () => ripple.remove() }
    );
  };

  // Determine classes
  let contentClass = 'timeline-content';
  if (effect === 'chromagrid') contentClass += ' chroma-card-effect';
  if (effect === 'magicbento') contentClass += ' magic-bento-effect';

  return (
    <div className="timeline-item animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
      <div className="timeline-dot"></div>
      <div 
        ref={cardRef}
        className={contentClass}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        style={{
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: '#0a0a0c'
        }}
      >
        <div style={{ position: 'relative', zIndex: 10 }}>
          <div className="timeline-date">{item.date}</div>
          <h3 className="timeline-title">{item.title}</h3>
          <p className="timeline-subtitle">{item.subtitle}</p>
          {item.description && (
            <p className="timeline-description" style={{ marginTop: '1rem', color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>
              {item.description}
            </p>
          )}
          {item.contributions && (
            <div className="timeline-contributions" style={{ marginTop: '1.25rem' }}>
              <h4 style={{ fontSize: '0.9rem', color: 'var(--accent-primary)', marginBottom: '0.5rem', fontWeight: 600 }}>Key Contributions:</h4>
              <ul style={{ paddingLeft: '1.2rem', margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {item.contributions.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Timeline = ({ data, effect = 'none' }) => {
  return (
    <div className="timeline-container">
      <div className="timeline-line"></div>
      {data.map((item, index) => (
        <TimelineItem key={index} item={item} index={index} effect={effect} />
      ))}
    </div>
  );
};

export default Timeline;
