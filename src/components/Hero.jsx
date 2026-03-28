import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Mail, Linkedin, Github } from 'lucide-react';

const useTypewriter = (words) => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  useEffect(() => {
    let timer;
    const i = loopNum % words.length;
    const fullText = words[i];

    const handleType = () => {
      setText(isDeleting 
        ? fullText.substring(0, text.length - 1) 
        : fullText.substring(0, text.length + 1)
      );

      let typeSpeed = isDeleting ? 40 : 100;

      if (!isDeleting && text === fullText) {
        typeSpeed = 3000;
        setIsDeleting(true);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        typeSpeed = 500;
      }

      timer = setTimeout(handleType, typeSpeed);
    };

    timer = setTimeout(handleType, isDeleting ? 40 : 100);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, words]);

  return text;
};

// Physics Variants
const containerVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 }
  }
};

const itemVariant = {
  hidden: { opacity: 0, y: 30, filter: 'blur(5px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { type: 'spring', stiffness: 100, damping: 20 } }
};

const Hero = () => {
  const words = ["Power BI & SQL.", "Data Visualization.", "Interactive Dashboards.", "Live API Integration."];
  const typingText = useTypewriter(words);

  return (
    <section id="home" className="section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '100px', paddingBottom: '160px', position: 'relative' }}>
      
      <motion.div 
        variants={containerVariant} 
        initial="hidden" 
        animate="visible" 
        className="container hero-grid" 
        style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 1fr)', gap: '4rem', alignItems: 'center', position: 'relative', zIndex: 2 }}
      >
        
        {/* Left Content Staggered */}
        <div style={{ zIndex: 10, position: 'relative' }}>
          
          <motion.div variants={itemVariant} style={{ position: 'absolute', top: '-40px', left: '10px' }}>
            <span className="handwriting" style={{ fontSize: '2rem', color: 'var(--text-muted)' }}>Hello there!</span>
          </motion.div>

          <motion.div variants={itemVariant} className="badge" style={{ display: 'inline-block', marginBottom: '2rem' }}>
            Aspiring Data Analyst
          </motion.div>
          
          <motion.div variants={itemVariant} style={{ position: 'relative', marginBottom: '1.5rem', minHeight: '14rem' }}>
            <h1 className="hero-title" style={{ fontSize: '4.8rem', lineHeight: '1.2', color: 'var(--text-main)', letterSpacing: '-0.03em' }}>
              Data to Insights. <br /> 
              <span className="text-gradient" style={{ display: 'inline-block', whiteSpace: 'nowrap', minWidth: '600px' }}>
                {typingText}
                <span style={{ borderRight: '4px solid var(--accent-primary)', animation: 'blink 1s step-end infinite', marginLeft: '2px' }}>&nbsp;</span>
              </span>
            </h1>
            <motion.span 
              initial={{ opacity: 0, scale: 0, rotate: -40 }}
              animate={{ opacity: 1, scale: 1, rotate: -10 }}
              transition={{ delay: 1.5, type: 'spring', stiffness: 200 }}
              className="handwriting hero-handwriting" 
              style={{ position: 'absolute', bottom: '0px', right: '10%', fontSize: '1.6rem', color: 'var(--accent-primary)' }}
            >
              My specialty!
            </motion.span>
          </motion.div>
          
          <motion.p variants={itemVariant} className="hero-subtitle" style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '520px', lineHeight: '1.8' }}>
            I am an aspiring Data Analyst proficient in data cleaning, modeling, and creating interactive dashboards. I possess a strong analytical mindset enabling me to present complex numbers into clear, meaningful decision-making narratives.
          </motion.p>
          
          <motion.div variants={itemVariant} className="hero-buttons" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <motion.a 
              whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(255, 90, 0, 0.3)' }} whileTap={{ scale: 0.95 }}
              href="mailto:paarthkumar199@gmail.com" className="btn-primary" style={{ padding: '0.8rem 2rem', fontSize: '1.1rem' }}
            >
              <Mail size={18} style={{ marginRight: '8px' }}/> Let's Talk
            </motion.a>
            <motion.a whileHover={{ scale: 1.1, rotate: 5 }} whileTap={{ scale: 0.9 }} href="https://www.linkedin.com/in/paarth-kumar/" target="_blank" rel="noreferrer" className="btn-secondary" style={{ padding: '0.8rem 1.5rem' }}>
              <Linkedin size={18} />
            </motion.a>
            <motion.a whileHover={{ scale: 1.1, rotate: -5 }} whileTap={{ scale: 0.9 }} href="https://github.com/Paarthkumar26" target="_blank" rel="noreferrer" className="btn-secondary" style={{ padding: '0.8rem 1.5rem' }}>
              <Github size={18} />
            </motion.a>
          </motion.div>
          
          {/* Animated Stats block */}
          <motion.div variants={itemVariant} className="hero-stats" style={{ display: 'flex', gap: '3rem', marginTop: '4rem', padding: '2rem 0', borderTop: '1px solid var(--border-light)' }}>
            <motion.div whileHover={{ y: -5 }}>
              <div style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--text-main)', lineHeight: '1' }}>3+</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem', fontWeight: '600' }}>Major Dashboards</div>
            </motion.div>
            <div style={{ width: '1px', backgroundColor: 'var(--border-light)' }}></div>
            <motion.div whileHover={{ y: -5 }}>
              <div style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--accent-primary)', lineHeight: '1' }}>Live</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem', fontWeight: '600' }}>API Data Tracking</div>
            </motion.div>
            <div style={{ width: '1px', backgroundColor: 'var(--border-light)' }}></div>
            <motion.div whileHover={{ y: -5 }}>
              <div style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--text-main)', lineHeight: '1' }}>MCA</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem', fontWeight: '600' }}>Postgraduate (2027)</div>
            </motion.div>
          </motion.div>
        </div>

        {/* Right Content - Parallax 3D Orbit Placeholder */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }} 
          animate={{ opacity: 1, scale: 1 }} 
          className="hero-right"
          style={{ position: 'relative', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
        >
          
          <motion.div animate={{ scale: [1, 1.1, 1], rotate: [0, 90, 360] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} style={{ position: 'absolute', width: '400px', height: '400px', background: 'var(--accent-light)', opacity: 0.15, filter: 'blur(50px)', borderRadius: '50%', top: '10%', right: '10%' }}></motion.div>
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 50, repeat: Infinity, ease: "linear" }} style={{ position: 'absolute', width: '400px', height: '400px', border: '2px dashed var(--accent-primary)', borderRadius: '30px', opacity: 0.3 }}></motion.div>
          
          {/* Continuous Floating Container */}
          <motion.div animate={{ y: [-15, 15, -15] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} style={{ position: 'relative', zIndex: 2 }}>
            <motion.div whileHover={{ scale: 1.05, rotate: 2 }} transition={{ type: 'spring', stiffness: 300, damping: 15 }} style={{ width: '350px', height: '420px', background: '#F0F0F0', borderRadius: '30px', boxShadow: '0 30px 60px -15px rgba(255, 90, 0, 0.3)', overflow: 'hidden', border: '8px solid #FFFFFF', position: 'relative', cursor: 'pointer' }}>
              <img src="/paarth.jpeg" alt="Paarth" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </motion.div>
            
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.2, type: 'spring' }} style={{ position: 'absolute', bottom: '-20px', left: '-40px', background: 'var(--bg-main)', padding: '0.5rem 1rem', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)', transform: 'rotate(-5deg)' }}>
              <span className="handwriting" style={{ fontSize: '1.6rem', color: 'var(--text-main)' }}>Yep, that's me! 🚀</span>
            </motion.div>
            
            <motion.div initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 1.4, type: 'spring' }} className="clean-card" style={{ position: 'absolute', top: '40px', right: '-40px', padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', background: '#fff' }}>
              <div style={{ background: 'var(--accent-glow)', padding: '0.75rem', borderRadius: '50%', color: 'var(--accent-primary)' }}>
                <motion.svg animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></motion.svg>
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600' }}>Active Analyst</div>
                <div style={{ fontSize: '1rem', color: 'var(--text-main)', fontWeight: '800' }}>Live Data</div>
              </div>
            </motion.div>
          </motion.div>

        </motion.div>

        <style dangerouslySetInnerHTML={{__html: `
          @keyframes blink {
            0%, 100% { border-color: transparent }
            50% { border-color: var(--accent-primary) }
          }
        `}} />
      </motion.div>

      {/* SVG Curve Transition to next section */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', overflow: 'hidden', lineHeight: 0, zIndex: 1 }}>
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ display: 'block', width: 'calc(100% + 1.3px)', height: '150px' }}>
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="var(--bg-secondary)"></path>
        </svg>
      </div>

    </section>
  );
};

export default Hero;
