import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Skills', href: '#skills' },
    { name: 'Work', href: '#projects' },
    { name: 'Education', href: '#education' }
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }} 
      animate={{ y: 0 }} 
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      className={scrolled ? 'scrolled' : ''}
    >
      <div className="container nav-container">
        
        <motion.div 
          whileHover={{ scale: 1.05 }} 
          whileTap={{ scale: 0.95 }}
          className="logo"
        >
          <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="logo-dot"></motion.div>
          PAARTH KUMAR
        </motion.div>
        
        <ul className="nav-links">
          {navLinks.map((link, i) => (
            <motion.li 
              key={i}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + (i * 0.1), type: 'spring', stiffness: 100 }}
            >
              <motion.a 
                whileHover={{ color: 'var(--accent-primary)', y: -2 }}
                href={link.href}
                style={{ display: 'inline-block' }}
              >
                {link.name}
              </motion.a>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
};

export default Navbar;
