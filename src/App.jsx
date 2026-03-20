import React from 'react';
import { motion, useScroll } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Resume from './components/Resume';
import Footer from './components/Footer';
import './App.css';

function App() {
  const { scrollYProgress } = useScroll();

  return (
    <>
      {/* Notion-style Side Scroll Slider Bar */}
      <motion.div
        style={{
          scaleY: scrollYProgress,
          position: 'fixed',
          top: 0,
          right: 0,
          bottom: 0,
          width: '6px',
          background: 'var(--accent-primary)',
          transformOrigin: 'top',
          zIndex: 9999,
          boxShadow: '-2px 0 10px rgba(255, 90, 0, 0.5)'
        }}
      />

      <div className="bg-pattern"></div>
      <div className="accent-blob orange"></div>
      <div className="accent-blob peach"></div>
      
      <Navbar />
      
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Education />
        <Resume />
      </main>
      
      <Footer />
    </>
  );
}

export default App;
