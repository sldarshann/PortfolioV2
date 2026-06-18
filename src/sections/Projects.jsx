import React from 'react';
import ChromaGrid from '../components/ChromaGrid';

const Projects = () => {
  const projectsData = [
    {
      title: 'AI Gym Management',
      subtitle: 'Smart fitness tracking using computer vision and edge-AI integration.',
      borderColor: '#6366f1',
      tags: ['OpenCV', 'ML', 'Flask', 'Python'],
      gradient: 'linear-gradient(145deg, rgba(99, 102, 241, 0.1), rgba(0,0,0,0.8))',
      image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=600',
      alt: 'Computer vision-based real-time pose estimation and workout form tracking dashboard interface in a gym setting'
    },
    {
      title: 'Chandrayaan Low Light Vision',
      subtitle: 'Deep learning based image enhancement for space-grade lunar exploration scenarios.',
      borderColor: '#8b5cf6',
      tags: ['Deep Learning', 'PyTorch', 'CV', 'Research'],
      gradient: 'linear-gradient(210deg, rgba(139, 92, 246, 0.1), rgba(0,0,0,0.8))',
      image: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&q=80&w=600',
      alt: 'Deep learning enhanced high-resolution satellite imagery showing lunar surface craters and topography details'
    },
    {
      title: 'Plant Disease Detection',
      subtitle: 'Automated crop health monitoring and disease identification system for farmers.',
      borderColor: '#10B981',
      tags: ['TensorFlow', 'Flask', 'Keras', 'IoT'],
      gradient: 'linear-gradient(165deg, rgba(16, 185, 129, 0.1), rgba(0,0,0,0.8))',
      image: 'https://images.unsplash.com/photo-1416879598555-25366479f632?auto=format&fit=crop&q=80&w=600',
      alt: 'Automated agricultural diagnostics interface displaying crop leaf analysis, health status, and disease classification details'
    },
    {
      title: 'Smart Mirror',
      subtitle: 'Award-winning AI-powered interactive mirror with custom IoT widget integration.',
      borderColor: '#06B6D4',
      tags: ['Computer Vision', 'Node.js', 'IoT', 'KSCST'],
      gradient: 'linear-gradient(195deg, rgba(6, 182, 212, 0.1), rgba(0,0,0,0.8))',
      image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=600',
      alt: 'Smart mirror dashboard UI displaying real-time weather, clock widgets, and system notifications on a sleek glass interface'
    },
    {
      title: 'Organ Donation App',
      subtitle: 'Secure and transparent donation tracking platform powered by Firebase Cloud.',
      borderColor: '#ef4444',
      tags: ['Android', 'Java', 'Firebase', 'Safety'],
      gradient: 'linear-gradient(225deg, rgba(239, 68, 68, 0.1), rgba(0,0,0,0.8))',
      image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=600',
      alt: 'Mobile application interface showcasing secure patient registration, organ donor status, and hospital logistics tracking pages'
    },
    {
      title: 'Find and Lost Portal',
      subtitle: 'Scalable enterprise portal for asset tracking and recovery management.',
      borderColor: '#f59e0b',
      tags: ['Java', 'SQL', 'Management', 'Web'],
      gradient: 'linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(0,0,0,0.8))',
      image: 'https://images.unsplash.com/photo-1549488344-c6cc2142e054?auto=format&fit=crop&q=80&w=600',
      alt: 'Web application dashboard showing asset recovery tracking records, reporting forms, and list of recovered items'
    }
  ];

  return (
    <section id="projects">
      <h2 className="section-title">Featured Projects</h2>
      <div style={{ position: 'relative' }}>
        {/* Glow effect */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '60%', height: '60%', background: 'var(--accent-primary)', filter: 'blur(200px)', borderRadius: '50%', opacity: 0.15, zIndex: 0, pointerEvents: 'none' }}></div>
        
        <ChromaGrid 
          items={projectsData} 
          columns={3} 
          radius={350} 
        />
      </div>
    </section>
  );
};

export default Projects;
