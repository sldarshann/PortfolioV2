import React, { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { Code2, Globe, Database, Brain, Wrench, Cloud } from 'lucide-react';
import { 
  SiC, SiCplusplus, SiPython, 
  SiHtml5, SiJavascript, SiReact, SiNodedotjs, 
  SiPostgresql, SiMongodb, SiJupyter, 
  SiGit, SiFigma, SiGooglecloud, SiVercel, SiGlitch, SiHuggingface, SiLangchain, SiPandas,
  SiNumpy, SiScikitlearn
} from 'react-icons/si';
import { DiSqllite } from 'react-icons/di';
import { FaJava, FaCss3 } from 'react-icons/fa';
import { VscTerminalLinux } from "react-icons/vsc";
import './Skills.css';

const skillCategories = [
  {
    id: 'prog',
    title: 'Programming Languages',
    description: 'Core languages for system and application development.',
    icon: <Code2 size={28} />,
    color: '#6366f1',
    skills: [
      { name: 'C', icon: <SiC /> },
      { name: 'Java', icon: <FaJava /> },
      { name: 'Python', icon: <SiPython /> }
    ]
  },
  {
    id: 'web',
    title: 'Web Development',
    description: 'Frontend and backend web technologies.',
    icon: <Globe size={28} />,
    color: '#8b5cf6',
    skills: [
      { name: 'HTML5', icon: <SiHtml5 /> },
      { name: 'CSS3', icon: <FaCss3 /> },
      { name: 'JavaScript', icon: <SiJavascript /> },
      { name: 'React.js', icon: <SiReact /> },
      { name: 'Node.js', icon: <SiNodedotjs /> }
    ]
  },
  {
    id: 'db',
    title: 'Databases',
    description: 'Relational and NoSQL data storage solutions.',
    icon: <Database size={28} />,
    color: '#10b981',
    skills: [
      { name: 'SQL', icon: <DiSqllite /> },
      { name: 'PostgreSQL', icon: <SiPostgresql /> },
      { name: 'MongoDB', icon: <SiMongodb /> }
    ]
  },
  {
    id: 'ai',
    title: 'AI & ML',
    description: 'Machine Learning models and data analytics.',
    icon: <Brain size={28} />,
    color: '#f59e0b',
    skills: [
      { name: 'ML Basics', icon: <SiJupyter /> },
      { name: 'Data Analytics', icon: <VscTerminalLinux /> },
      { name: 'HuggingFace', icon: <SiHuggingface/> },
      { name: 'LangChain', icon: <SiLangchain/>},
      { name: 'Pandas', icon: <SiPandas/>},
      { name: 'NumPy', icon: <SiNumpy/>},
      { name: 'Scikitlearn', icon: <SiScikitlearn/>}
    ]
  },
  {
    id: 'tools',
    title: 'Tools & Productivity',
    description: 'Version control and design platforms.',
    icon: <Wrench size={28} />,
    color: '#ec4899',
    skills: [
      { name: 'Git', icon: <SiGit /> },
      { name: 'Figma', icon: <SiFigma /> }
    ]
  },
  {
    id: 'cloud',
    title: 'Hosting & Deployment',
    description: 'Cloud infrastructure and hosting services.',
    icon: <Cloud size={28} />,
    color: '#06b6d4',
    skills: [
      { name: 'GCP', icon: <SiGooglecloud /> },
      { name: 'Vercel', icon: <SiVercel /> },
      { name: 'Glitch', icon: <SiGlitch /> }
    ]
  }
];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState(skillCategories[0]);
  const [hoveredCategory, setHoveredCategory] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    gsap.fromTo('.marquee-content', 
      { opacity: 0 },
      { opacity: 1, duration: 0.5 }
    );
  }, [activeCategory]);

  return (
    <section id="skills" style={{ 
      minHeight: '100vh', 
      paddingTop: '8rem', 
      paddingBottom: '4rem', 
      maxWidth: '1400px',
      margin: '0 auto',
      display: 'flex', 
      flexDirection: 'column'
    }}>
      <div className="skills-particles">
        {[...Array(15)].map((_, i) => (
          <div key={i} className="skills-particle" style={{
            '--tx': `${(Math.random() - 0.5) * 200}vw`,
            '--ty': `${(Math.random() - 0.5) * 200}vh`,
            '--duration': `${15 + Math.random() * 20}s`,
            '--delay': `-${Math.random() * 20}s`,
            '--opacity': 0.1 + Math.random() * 0.3,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`
          }}></div>
        ))}
      </div>

      <h2 className="section-title animate-fade-in" style={{ marginBottom: '4rem', position: 'relative', zIndex: 10 }}>Technical Skills</h2>
      
      <div className="skills-container animate-fade-in" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 1fr)', 
        gap: '4rem',
        alignItems: 'stretch',
        animationDelay: '0.2s',
        animationFillMode: 'both'
      }}>
        
        {/* Left Side: Categories */}
        <div className="categories-list" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {skillCategories.map((category) => {
            const isActive = activeCategory.id === category.id;
            const isHovered = hoveredCategory === category.id;
            return (
              <div 
                key={category.id}
                onClick={() => setActiveCategory(category)}
                onMouseEnter={() => setHoveredCategory(category.id)}
                onMouseLeave={() => setHoveredCategory(null)}
                style={{
                  padding: '1.5rem',
                  borderRadius: '16px',
                  background: isActive ? `linear-gradient(135deg, ${category.color}22, transparent)` : isHovered ? `linear-gradient(135deg, ${category.color}11, transparent)` : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${isActive ? category.color : isHovered ? category.color : 'rgba(255,255,255,0.08)'}`,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.5rem',
                  transform: isActive ? 'translateX(10px)' : 'translateX(0)',
                  boxShadow: isActive ? `0 4px 20px ${category.color}15` : isHovered ? `0 4px 16px ${category.color}20` : 'none',
                  flex: '1',
                }}
                onMouseOver={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = `linear-gradient(135deg, ${category.color}11, transparent)`;
                    e.currentTarget.style.borderColor = category.color;
                  }
                }}
                onMouseOut={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                  }
                }}
              >
                <div style={{ 
                  color: isActive ? category.color : 'var(--text-secondary)',
                  transition: 'color 0.3s ease'
                }}>
                  {category.icon}
                </div>
                <div>
                  <h3 style={{ 
                    fontSize: '1.2rem', 
                    fontWeight: 600, 
                    marginBottom: '0.25rem',
                    color: isActive ? '#fff' : 'var(--text-secondary)'
                  }}>
                    {category.title}
                  </h3>
                  <p style={{ 
                    fontSize: '0.9rem', 
                    color: 'var(--text-secondary)',
                    margin: 0,
                    lineHeight: 1.4
                  }}>
                    {category.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Right Side: Logos Panel */}
        <div className="logos-panel" style={{
          background: 'var(--glass-bg)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid var(--glass-border)',
          borderRadius: '24px',
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-evenly',
          position: 'relative',
          overflow: 'hidden',
        }}>
          
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '300px',
            height: '300px',
            background: hoveredCategory
              ? skillCategories.find(c => c.id === hoveredCategory)?.color
              : activeCategory.color,
            filter: 'blur(120px)',
            opacity: 0.15,
            borderRadius: '50%',
            zIndex: 0,
            transition: 'background 0.5s ease'
          }}></div>



          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%', zIndex: 1, flex: 1, justifyContent: 'space-evenly' }}>
            {skillCategories.map((category, i) => {
              const duration = `${35 + (i % 3) * 5}s`;
              const direction = i % 2 === 0 ? 'normal' : 'reverse';
              const isPaused = hoveredCategory === category.id;
              
              return (
                <div key={i} className="marquee-container" style={{
                  width: '100%',
                  overflow: 'hidden',
                  position: 'relative',
                  maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
                  WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
                }}>
                  <div
                    className="marquee-content"
                    style={{ 
                      display: 'flex', 
                      gap: '3rem', 
                      width: 'max-content',
                      animationDuration: duration,
                      animationDirection: direction,
                      animationPlayState: isPaused ? 'paused' : 'running',
                      opacity: isPaused ? 1 : (hoveredCategory && hoveredCategory !== category.id ? 0.4 : 1),
                      transition: 'opacity 0.3s ease',
                    }}
                  >
                    {[...category.skills, ...category.skills, ...category.skills].map((skill, index) => (
                      <div 
                        key={`${category.id}-${skill.name}-${i}-${index}`}
                        className="skill-logo-item"
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '0.5rem',
                          color: isPaused ? category.color : 'var(--text-secondary)',
                          transition: 'color 0.3s ease, transform 0.3s ease',
                          cursor: 'default',
                          minWidth: '80px'
                        }}
                        onMouseOver={(e) => {
                          e.currentTarget.style.color = category.color;
                          e.currentTarget.style.transform = 'translateY(-5px)';
                        }}
                        onMouseOut={(e) => {
                          e.currentTarget.style.color = isPaused ? category.color : 'var(--text-secondary)';
                          e.currentTarget.style.transform = 'translateY(0)';
                        }}
                      >
                        <div style={{ fontSize: '2.5rem' }}>
                          {skill.icon}
                        </div>
                        <span style={{ fontSize: '0.78rem', fontWeight: 500, textAlign: 'center' }}>
                          {skill.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 968px) {
          .skills-container {
            grid-template-columns: 1fr !important;
          }
          .logos-panel {
            position: relative !important;
            top: 0 !important;
            min-height: auto !important;
          }
        }

        .categories-list > div {
          flex: 1;
          min-height: 0;
        }
      `}</style>

    </section>
  );
};

export default Skills;
