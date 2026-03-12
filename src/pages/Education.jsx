import React from 'react';
import Timeline from '../components/Timeline';

const educationData = [
  {
    date: '2018-2020',
    title: 'Secondary Education - N M K High School - 95.95%',
    subtitle: 'Basaveshwara Extension, Jagalur, Davanagere, Karnataka'
  },
  {
    date: '2020-2022',
    title: "Pre University - KLE's Prerana PU College - 89.99%",
    subtitle: 'BVB Campus, Vidyanagar, Hubballi, Karnataka'
  },
  {
    date: '2022-2026',
    title: 'Bachelors Degree (pursuing) - Cambridge Institute Of Technology - SGPA - 9.1',
    subtitle: 'Off International Airport Road, Kundana, Bengaluru, Karnataka'
  }
];

const Education = () => {
  return (
    <section id="education" style={{ paddingTop: '8rem', paddingBottom: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
      <h2 className="section-title animate-fade-in" style={{ color: 'var(--accent-primary)', textShadow: '0 0 20px rgba(99, 102, 241, 0.5)'}}>
        Education
      </h2>
      <Timeline data={educationData} effect="magicbento" />
    </section>
  );
};

export default Education;
