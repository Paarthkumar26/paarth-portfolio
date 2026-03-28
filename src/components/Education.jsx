import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Award, BookOpen, Clock } from 'lucide-react';

const eduData = [
  {
    id: 0,
    year: '2025 — 2027',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Jagan Institute of Management Studies (JIMS)',
    desc: 'Pursuing expansive post-graduate specialization in computer applications with focused implementations in algorithmic data management.',
    icon: <GraduationCap size={28} />,
    color: '#FF5A00',
    bgImg: 'linear-gradient(135deg, rgba(255, 90, 0, 0.05) 0%, rgba(255, 90, 0, 0.01) 100%)'
  },
  {
    id: 1,
    year: '2022 — 2025',
    degree: 'Bachelor of Computer Applications',
    institution: 'United College of Education',
    desc: 'Achieved 7.7 CGPA. Core foundations built in database optimization, general computing architecture, and software analytics.',
    icon: <BookOpen size={28} />,
    color: '#10B981',
    bgImg: 'linear-gradient(135deg, rgba(16, 185, 129, 0.05) 0%, rgba(16, 185, 129, 0.01) 100%)'
  },
  {
    id: 2,
    year: 'Certification',
    degree: 'Career Skills in Data Analytics',
    institution: 'LinkedIn Certification',
    desc: '10-hour certified foundational course mapping the professional prerequisites and core analytical skills needed for rapid data ingestion insights.',
    icon: <Award size={28} />,
    color: '#0275D8',
    bgImg: 'linear-gradient(135deg, rgba(2, 117, 216, 0.05) 0%, rgba(2, 117, 216, 0.01) 100%)'
  },
  {
    id: 3,
    year: '2021 — 2022',
    degree: 'Class 12th — CBSE 63.2%',
    institution: 'Jain Happy School',
    desc: 'Completed secondary education with foundational focus on mathematics and science.',
    icon: <Clock size={28} />,
    color: '#6366F1',
    bgImg: 'linear-gradient(135deg, rgba(99, 102, 241, 0.05) 0%, rgba(99, 102, 241, 0.01) 100%)'
  }
];

const Education = () => {
  const [activeItem, setActiveItem] = useState(0);

  return (
    <section id="education" className="section" style={{ background: 'var(--bg-main)', padding: '6rem 0' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', position: 'relative', marginBottom: '4rem' }}>
          <span className="handwriting" style={{ position: 'absolute', top: '-15px', right: '35%', fontSize: '1.8rem', color: 'var(--text-muted)', transform: 'rotate(-5deg)' }}>Always learning</span>
          <h2 className="section-title" style={{ marginBottom: 0 }}>
            Academic <span>Foundation</span>
          </h2>
        </div>

        {/* Mind-Blowing Expanding Flex Accordion */}
        <div className="edu-container" style={{ display: 'flex', gap: '1rem', height: '400px', width: '100%', maxWidth: '1000px', margin: '0 auto' }}>
          {eduData.map((edu) => {
            const isActive = activeItem === edu.id;

            return (
              <motion.div
                key={edu.id}
                layout
                onClick={() => setActiveItem(edu.id)}
                onHoverStart={() => setActiveItem(edu.id)}
                initial={{ borderRadius: 24 }}
                animate={{ 
                  flex: isActive ? 5 : 1,
                  background: isActive ? '#fff' : 'var(--bg-secondary)',
                  borderColor: isActive ? 'var(--border-light)' : 'transparent',
                }}
                transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                className="edu-card"
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  border: '1px solid transparent',
                  boxShadow: isActive ? 'var(--shadow-md)' : 'none',
                  display: 'flex',
                  alignItems: 'end',
                  padding: isActive ? '2rem' : '1.5rem',
                }}
              >
                {/* Background Gradient */}
                {isActive && (
                  <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: edu.bgImg, zIndex: 0 }}
                  />
                )}

                {/* Content Container */}
                <div style={{ position: 'relative', zIndex: 1, width: '100%', display: 'flex', flexDirection: isActive ? 'column' : 'column-reverse', alignItems: isActive ? 'flex-start' : 'center', height: '100%', justifyContent: isActive ? 'space-between' : 'flex-start' }}>
                  
                  {/* Top Area / Icon Profile */}
                  <div style={{ display: 'flex', flexDirection: isActive ? 'row' : 'column', alignItems: 'center', gap: '1rem', width: '100%' }}>
                    <motion.div layout style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '60px', height: '60px', borderRadius: '16px', background: 'var(--bg-main)', border: `1px solid var(--border-light)`, color: edu.color, boxShadow: 'var(--shadow-sm)', flexShrink: 0 }}>
                      {edu.icon}
                    </motion.div>
                    
                    <AnimatePresence>
                      {isActive && (
                        <motion.div 
                          initial={{ opacity: 0, x: -10 }} 
                          animate={{ opacity: 1, x: 0 }} 
                          exit={{ opacity: 0, x: -10 }} 
                          transition={{ duration: 0.2 }}
                          style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}
                        >
                          <div style={{ fontSize: '0.9rem', fontWeight: '800', color: edu.color, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                            {edu.year}
                          </div>
                          <div style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                            {edu.institution}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Main Expandable Text */}
                  <div style={{ display: 'flex', width: '100%', alignItems: 'flex-end', justifyContent: isActive ? 'flex-start' : 'center', flex: 1 }}>
                    <AnimatePresence mode="wait">
                      {isActive ? (
                        <motion.div 
                          key="active-content"
                          initial={{ opacity: 0, y: 20 }} 
                          animate={{ opacity: 1, y: 0 }} 
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.3, delay: 0.1 }}
                          style={{ maxWidth: '500px' }}
                        >
                          <h3 style={{ fontSize: '1.8rem', color: 'var(--text-main)', marginBottom: '1rem', lineHeight: '1.1', fontWeight: '800' }}>
                            {edu.degree}
                          </h3>
                          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: '1.6' }}>
                            {edu.desc}
                          </p>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="inactive-content"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="edu-card-inactive-text"
                          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}
                        >
                          {edu.year}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Education;
