import React, { useEffect } from 'react';
import { Trophy, Star, Lightbulb } from 'lucide-react';
import './Achievements.css';

const achievementsData = [
  {
    icon: <Trophy size={40} />,
    title: 'Ideathon Runner-up',
    description: 'Secured second prize at Ideathon held by TechFinity club at Cambridge Institute of Technology.',
    label: 'Competition',
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, #f59e0b22, #f59e0b05)',
    badge: '🥈 2nd Place'
  },
  {
    icon: <Star size={40} />,
    title: 'MLSA Quiz Runner-up',
    description: 'Second Prize Winner in Quiz Conducted by Microsoft Learn Student Ambassadors (MLSA).',
    label: 'Knowledge',
    color: '#6366f1',
    gradient: 'linear-gradient(135deg, #6366f122, #6366f105)',
    badge: '🏆 2nd Place'
  },
  {
    icon: <Lightbulb size={40} />,
    title: 'KSCST Project Selection',
    description: 'Smart Mirror project selected for the Karnataka State Council for Science and Technology (KSCST) Student Project Programme.',
    label: 'Research',
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #10b98122, #10b98105)',
    badge: '✅ Selected'
  }
];

const Achievements = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section
      id="achievements"
      style={{
        minHeight: '100vh',
        paddingTop: '8rem',
        paddingBottom: '6rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        maxWidth: '1400px',
        margin: '0 auto',
        width: '100%',
      }}
    >
      <h2 className="section-title animate-fade-in">Achievements</h2>
      <p className="animate-fade-in" style={{
        color: 'var(--text-secondary)',
        fontSize: '1.1rem',
        marginBottom: '4rem',
        textAlign: 'center',
        animationDelay: '0.1s',
        animationFillMode: 'both',
        maxWidth: '600px'
      }}>
        Recognition and milestones earned through dedication, innovation, and academic excellence.
      </p>

      <div className="achievements-grid animate-fade-in" style={{ animationDelay: '0.2s', animationFillMode: 'both', width: '100%' }}>
        {achievementsData.map((item, i) => (
          <div
            key={i}
            className="achievement-card"
            style={{
              background: item.gradient,
              border: `1px solid ${item.color}33`,
              borderRadius: '24px',
              padding: '2.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
              cursor: 'default',
              transition: 'all 0.35s ease',
              position: 'relative',
              overflow: 'hidden',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = `0 20px 50px ${item.color}25`;
              e.currentTarget.style.borderColor = `${item.color}66`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
              e.currentTarget.style.borderColor = `${item.color}33`;
            }}
          >
            {/* Glow blob */}
            <div style={{
              position: 'absolute',
              top: '-40px',
              right: '-40px',
              width: '180px',
              height: '180px',
              background: item.color,
              borderRadius: '50%',
              filter: 'blur(80px)',
              opacity: 0.12,
              pointerEvents: 'none'
            }} />

            {/* Top row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{
                color: item.color,
                background: `${item.color}18`,
                borderRadius: '16px',
                padding: '0.75rem',
                display: 'inline-flex',
              }}>
                {item.icon}
              </div>
              <span style={{
                fontSize: '0.8rem',
                fontWeight: 600,
                padding: '0.4rem 0.9rem',
                borderRadius: '20px',
                background: `${item.color}18`,
                color: item.color,
                border: `1px solid ${item.color}33`,
                letterSpacing: '0.5px',
              }}>
                {item.label}
              </span>
            </div>

            {/* Content */}
            <div style={{ flex: 1 }}>
              <h3 style={{
                fontSize: '1.4rem',
                fontWeight: 700,
                color: '#fff',
                marginBottom: '0.75rem',
                lineHeight: 1.3
              }}>
                {item.title}
              </h3>
              <p style={{
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                fontSize: '0.95rem',
                margin: 0
              }}>
                {item.description}
              </p>
            </div>

            {/* Badge */}
            <div style={{
              paddingTop: '1.25rem',
              borderTop: `1px solid ${item.color}22`,
              fontSize: '0.95rem',
              fontWeight: 600,
              color: item.color,
            }}>
              {item.badge}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
