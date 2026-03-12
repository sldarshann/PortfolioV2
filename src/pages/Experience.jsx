import React from 'react';
import Timeline from '../components/Timeline';

const experienceData = [
  {
    date: 'AUG 2025 - JAN 2026',
    title: 'Intern - DRDO-LRDE',
    subtitle: 'Electronics & Radar Development Establishment - Bengaluru',
    description: 'Collaborated with engineering teams at DRDO – LRDE on radar system analysis tools and structured technical datasets. Supported data validation processes and developed automation scripts to enhance system reliability and maintainability.',
    contributions: [
      'Developed Python scripts for data preprocessing, validation, and automation of analytical workflows.',
      'Worked with structured engineering datasets related to radar technologies and internal analysis tools.',
      'Assisted engineers in debugging software modules and verifying system outputs across internal tools.',
      'Performed data consistency checks and supported technical analysis tasks for engineering teams.',
      'Documented technical processes, system workflows, and observations for future engineering reference.',
      'Collaborated with cross-functional teams following strict security and organizational guidelines.'
    ]
  },
  {
    date: 'JUL 2025 - SEP 2025',
    title: 'Intern - KPBSupports Solutions',
    subtitle: 'Software & Data Internship - Bengaluru',
    description: 'Contributed to backend development and data processing tasks in a collaborative software environment. Gained exposure to Agile practices, relational databases, and automation workflows.',
    contributions: [
      'Wrote optimized SQL queries to extract, analyze, and validate data from relational databases.',
      'Assisted in backend development tasks and created automation scripts using Python.',
      'Supported debugging and troubleshooting of application modules to improve system performance.',
      'Contributed to data validation and processing workflows used in internal software systems.',
      'Worked within Agile development processes and used Git for version control.',
      'Collaborated with developers and analysts to understand requirements and improve data workflows.'
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" style={{ paddingTop: '8rem', paddingBottom: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
      <h2 className="section-title animate-fade-in" style={{ color: 'var(--accent-primary)', textShadow: '0 0 20px rgba(99, 102, 241, 0.5)' }}>
        Professional Experience
      </h2>
      <Timeline data={experienceData} effect="chromagrid" />
    </section>
  );
};

export default Experience;
