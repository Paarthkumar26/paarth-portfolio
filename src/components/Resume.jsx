import React from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, Sparkles } from 'lucide-react';

const Resume = () => {
  return (
    <section id="resume" className="section" style={{ padding: '6rem 0', background: 'var(--bg-main)', position: 'relative', overflow: 'hidden' }}>
      
      {/* Background Decorators */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }}>
        <div style={{ position: 'absolute', width: '300px', height: '300px', background: 'var(--accent-light)', opacity: 0.08, filter: 'blur(50px)', borderRadius: '50%', top: '10%', left: '10%' }}></div>
        <div style={{ position: 'absolute', width: '250px', height: '250px', background: 'var(--accent-primary)', opacity: 0.05, filter: 'blur(50px)', borderRadius: '50%', bottom: '10%', right: '20%' }}></div>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="white-panel resume-panel"
          style={{ 
            padding: '5rem 3rem', 
            borderRadius: '32px', 
            textAlign: 'center', 
            background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.6) 100%)',
            border: '1px solid var(--border-light)',
            boxShadow: 'var(--shadow-lg)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '2rem'
          }}
        >
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', width: '100%' }}>
            <motion.div 
              animate={{ rotate: [0, 10, -10, 0] }} 
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              style={{ padding: '1.2rem', background: 'var(--bg-secondary)', borderRadius: '24px', color: 'var(--text-main)', boxShadow: 'var(--shadow-sm)' }}
            >
              <FileText size={32} />
            </motion.div>
            <motion.div 
              animate={{ rotate: [0, -15, 15, 0] }} 
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              style={{ padding: '1.2rem', background: 'var(--accent-glow)', borderRadius: '24px', color: 'var(--accent-primary)', boxShadow: 'var(--shadow-md)' }}
            >
              <Sparkles size={32} />
            </motion.div>
          </div>

          <div>
            <h2 className="resume-title" style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '1rem', letterSpacing: '-0.02em', lineHeight: '1.1' }}>
              Want the <span style={{ color: 'var(--accent-primary)' }}>hard data?</span>
            </h2>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '500px', margin: '0 auto', lineHeight: '1.6' }}>
              Download my complete timeline, tech stack, and professional history packaged into a single readable artifact.
            </p>
          </div>

          <motion.a 
            href="/Paarth_Kumar_Resume.pdf" // Placeholder: User must add the PDF file to 'public' folder
            download="Paarth_Kumar_Resume.pdf"
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px -10px rgba(255, 90, 0, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary resume-btn" 
            style={{ 
              padding: '1.2rem 3rem', 
              fontSize: '1.2rem', 
              borderRadius: '999px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              marginTop: '1rem'
            }}
          >
            <Download size={24} /> Extract Resume Bundle
          </motion.a>
          
          <span className="handwriting" style={{ position: 'absolute', bottom: '2.5rem', right: '25%', fontSize: '1.6rem', color: 'var(--text-muted)', transform: 'rotate(-5deg)' }}>
            100% verified data
          </span>

        </motion.div>
      </div>
    </section>
  );
};

export default Resume;
