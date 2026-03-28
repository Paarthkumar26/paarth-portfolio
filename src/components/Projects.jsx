import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Activity, Database, GitBranch, Github } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Delhi Traffic Violation & Accident Risk Analysis',
    category: 'Power BI Dashboard (Feb 2026)',
    desc: 'Built an interactive Power BI dashboard tracking severity, real-life consequences, high-risk zones, and behavioral causes like over-speeding. Geared to provide actionable insights for urban safety planning.',
    tags: ['Power BI', 'Data Modeling', 'KPI Analysis'],
    stats: [
      { label: 'Actionable Goal', value: 'Safety Insights' },
      { label: 'Focus', value: 'High-risk Zones' }
    ],
    icon: <Activity size={32} />,
    githubUrl: 'https://github.com/Paarthkumar26/Delhi-traffic-accident-and-risk-analysis'
  },
  {
    id: 2,
    title: 'Weather Analytics Dashboard',
    category: 'Real-time API Monitor (Jan 2026)',
    desc: 'Developed a live condition dashboard visualizing key metrics like temperature, humidity, wind speed, air quality, and UV index utilizing location-based data to support swift decision making.',
    tags: ['Power BI', 'Dashboard Design', 'Weather API'],
    stats: [
      { label: 'Live Metrics', value: '5+ Real-time' },
      { label: 'Data Source', value: 'Location-Based' }
    ],
    icon: <Database size={32} />,
    githubUrl: 'https://github.com/Paarthkumar26/Live-weather-dashboard'
  },
  {
    id: 3,
    title: 'Sales Performance Analytics',
    category: 'Regional Tracking (Oct 2025)',
    desc: 'Created an in-depth MS Excel tracking platform to identify top-performing product categories via localized trend analytics, empowering core business data-driven decision making matrices.',
    tags: ['MS Excel', 'Data Visualization', 'Trend Analysis'],
    stats: [
      { label: 'Coverage', value: 'Multi-Region' },
      { label: 'Core Aim', value: 'Trend Detection' }
    ],
    icon: <GitBranch size={32} />,
    githubUrl: 'https://github.com/Paarthkumar26/Sales-Profit-Dashboard'
  }
];

const Projects = () => {
  const [activeProject, setActiveProject] = useState(projects[0]);

  return (
    <section id="projects" className="section" style={{ padding: '10rem 0', background: 'var(--bg-main)' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', position: 'relative', marginBottom: '6rem' }}>
          <span className="handwriting" style={{ position: 'absolute', top: '-25px', right: '35%', fontSize: '1.8rem', color: 'var(--text-muted)' }}>Real world impact</span>
          <h2 className="section-title" style={{ marginBottom: 0 }}>
            Featured <span>Analyses</span>
          </h2>
        </div>
        
        {/* Interactive Interactive Case Study Explorer Layout */}
        <div className="projects-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.4fr)', gap: '4rem', alignItems: 'start' }}>
          
          {/* Left Column: Interactive Project List */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              visible: { transition: { staggerChildren: 0.15 } }
            }}
            className="project-list"
            style={{ display: 'flex', flexDirection: 'column', gap: '1rem', position: 'sticky', top: '120px' }}
          >
            {projects.map((p) => {
              const isActive = activeProject.id === p.id;
              return (
                <motion.div 
                  key={p.id}
                  variants={{
                    hidden: { opacity: 0, x: -50, filter: 'blur(10px)' },
                    visible: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { type: 'spring' } }
                  }}
                  onClick={() => setActiveProject(p)}
                  whileHover={{ x: 10 }}
                  style={{
                    padding: '2rem',
                    cursor: 'pointer',
                    borderRadius: '20px',
                    transition: 'background 0.4s, border 0.4s, box-shadow 0.4s',
                    background: isActive ? 'var(--bg-secondary)' : 'transparent',
                    border: isActive ? '1px solid var(--border-light)' : '1px solid transparent',
                    boxShadow: isActive ? 'var(--shadow-md)' : 'none',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  {/* Left Accent Bar for Active State */}
                  <motion.div 
                    animate={{ height: isActive ? '100%' : '0%' }}
                    style={{ position: 'absolute', left: 0, top: 0, width: '4px', background: 'var(--accent-primary)', bottom: 0 }}
                  />

                  <div style={{ color: isActive ? 'var(--accent-primary)' : 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: '700', marginBottom: '0.5rem', transition: 'color 0.3s' }}>
                    {p.category}
                  </div>
                  <h3 style={{ fontSize: isActive ? '1.8rem' : '1.4rem', color: isActive ? 'var(--text-main)' : 'var(--text-muted)', transition: 'all 0.3s', lineHeight: '1.2' }}>
                    {p.title}
                  </h3>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Right Column: Dynamic Project Display Window */}
          <div className="project-display-window" style={{ position: 'relative', minHeight: '600px' }}>
            {/* Background Blob for aesthetics */}
            <div style={{ position: 'absolute', width: '300px', height: '300px', background: 'var(--accent-light)', opacity: 0.15, filter: 'blur(60px)', borderRadius: '50%', top: '20%', right: '-10%', zIndex: 0 }}></div>

            <AnimatePresence mode='wait'>
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -40, filter: 'blur(10px)' }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="white-panel project-panel"
                style={{ 
                  position: 'relative', 
                  zIndex: 2, 
                  padding: '4rem', 
                  borderRadius: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2.5rem',
                  border: '1px solid var(--border-light)'
                }}
              >
                
                {/* Header Icon & Title */}
                <div className="project-panel-header" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                  <div style={{ width: '80px', height: '80px', borderRadius: '24px', background: 'var(--bg-secondary)', border: '1px solid var(--border-light)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--accent-primary)' }}>
                    {activeProject.icon}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '2.5rem', color: 'var(--text-main)', lineHeight: '1.1', letterSpacing: '-0.02em' }}>{activeProject.title}</h3>
                  </div>
                </div>

                <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: '1.8' }}>
                  {activeProject.desc}
                </p>

                {/* Tags Grid and Action link */}
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                    {activeProject.tags.map(tag => (
                      <span key={tag} className="badge" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-light)', color: 'var(--text-main)' }}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <motion.a
                    whileHover={{ scale: 1.05, y: -2, boxShadow: '0 10px 20px -5px rgba(255, 90, 0, 0.4)' }}
                    whileTap={{ scale: 0.95 }}
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                    style={{ padding: '0.6rem 1.25rem', fontSize: '0.95rem' }}
                  >
                    <Github size={18} style={{ marginRight: '8px' }} /> View on GitHub
                  </motion.a>
                </div>

                {/* Massive Stats Display */}
                <div className="project-stats" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '1rem', paddingTop: '2.5rem', borderTop: '1px solid var(--border-light)' }}>
                  {activeProject.stats.map((stat, i) => (
                    <div key={i}>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: '600', marginBottom: '0.5rem' }}>
                        {stat.label}
                      </div>
                      <div style={{ fontSize: '2.8rem', fontWeight: '800', color: i === 0 ? 'var(--text-main)' : 'var(--accent-primary)', lineHeight: '1', letterSpacing: '-0.04em' }}>
                        {stat.value}
                      </div>
                    </div>
                  ))}
                </div>

              </motion.div>
            </AnimatePresence>
            
          </div>
        </div>

      </div>
    </section>
  );
};

export default Projects;
