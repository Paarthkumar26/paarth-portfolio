import React, { useRef } from 'react';
import { motion } from 'framer-motion';

const skillsData = [
  {
    category: "Languages & Core",
    desc: "Python programming and SQL database querying for heavy data lifting.",
    color: "#E5ECEF",
    accent: "#0275D8",
    techs: [
      { name: "Python", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg", size: 75, top: '40%', left: '20%' },
      { name: "SQL", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg", size: 65, top: '25%', left: '55%' },
    ]
  },
  {
    category: "Tools & Dashboards",
    desc: "Data visualization and interactive KPI dashboards using live APIs and modeling.",
    color: "#FDF4E3",
    accent: "#F59E0B",
    techs: [
      { name: "MySQL Workbench", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg", size: 70, top: '20%', left: '40%' },
      { name: "Excel", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg", size: 55, top: '55%', left: '20%' }, // Placeholder for generic data tool
      { name: "PowerBI", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-plain.svg", size: 60, top: '45%', left: '60%' } // Placeholder
    ]
  },
  {
    category: "Soft Skills",
    desc: "Confident presentation of complex data insights, writing, and event management.",
    color: "#F3F4F6",
    accent: "#10B981",
    techs: [
      { name: "Public Speaking", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/slack/slack-original.svg", size: 50, top: '30%', left: '30%' },
      { name: "Event Mgmt", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/trello/trello-original.svg", size: 55, top: '50%', left: '50%' }
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3
    }
  }
};

const cardVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
};

const Skills = () => {
  const containerRef = useRef(null);
  
  return (
    <section id="skills" className="section" style={{ background: 'var(--bg-secondary)', padding: '2rem 0 8rem 0', position: 'relative', overflow: 'hidden' }}>
      
      {/* Background Decorators */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
        style={{ position: 'absolute', right: '-10%', top: '20%', width: '500px', height: '500px', border: '1px dashed var(--border-light)', borderRadius: '50%', opacity: 0.5 }} 
      />
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
        style={{ position: 'absolute', left: '-5%', bottom: '-10%', width: '300px', height: '300px', border: '1px dashed var(--border-light)', borderRadius: '50%', opacity: 0.5 }} 
      />

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        
        <div style={{ textAlign: 'center', position: 'relative', marginBottom: '6rem' }}>
          <h2 className="section-title" style={{ marginBottom: '1rem' }}>
            Technical <span style={{ color: 'var(--accent-primary)' }}>Arsenal</span>
          </h2>
          <span className="handwriting" style={{ position: 'absolute', top: '-15px', right: '15%', fontSize: '1.8rem', color: 'var(--text-muted)' }}>The elite toolkit</span>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem', lineHeight: '1.7' }}>
            High-performance tools mapped across my data lifecycle. <b>Drag the tech nodes around!</b>
          </p>
        </div>

        <motion.div 
          ref={containerRef}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="skills-grid"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2.5rem' }}
        >
          {skillsData.map((panel, idx) => (
            <motion.div 
              key={idx} 
              variants={cardVariants}
              whileHover={{ scale: 1.02 }}
              style={{ 
                position: 'relative',
                background: panel.color, 
                borderRadius: '24px', 
                padding: '3rem 2rem', 
                boxShadow: 'var(--shadow-md)',
                overflow: 'hidden',
                minHeight: '380px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                border: '1px solid rgba(255,255,255,0.5)'
              }}
            >
              
              {/* Floating Tech Logos Environment - Draggable */}
              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
                {panel.techs.map((tech, i) => (
                  <motion.div
                    key={i}
                    drag
                    dragConstraints={containerRef}
                    dragElastic={0.2}
                    whileHover={{ scale: 1.2, cursor: "grabbing" }}
                    whileDrag={{ scale: 1.1, zIndex: 50 }}
                    animate={{ 
                      y: [0, -15, 0], 
                      rotate: [0, Math.random() > 0.5 ? 5 : -5, 0] 
                    }}
                    transition={{ 
                      repeat: Infinity, 
                      duration: 4 + Math.random() * 2, 
                      ease: "easeInOut",
                      delay: i * 0.3 
                    }}
                    style={{
                      position: 'absolute',
                      top: tech.top,
                      left: tech.left,
                      width: tech.size,
                      height: tech.size,
                      background: 'white',
                      borderRadius: '16px',
                      padding: '10px',
                      boxShadow: 'var(--shadow-sm)',
                      pointerEvents: 'auto',
                      cursor: 'grab',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      filter: 'drop-shadow(0px 10px 15px rgba(0,0,0,0.05))'
                    }}
                  >
                    <img src={tech.src} alt={tech.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} draggable="false" />
                  </motion.div>
                ))}
              </div>

              {/* Panel Content Overlay */}
              <div style={{ position: 'relative', zIndex: 10, background: 'rgba(255,255,255,0.8)', padding: '1.5rem', borderRadius: '16px', backdropFilter: 'blur(8px)', borderLeft: `4px solid ${panel.accent}` }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '0.5rem' }}>{panel.category}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>{panel.desc}</p>
              </div>

            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
