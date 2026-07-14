import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import logo from '../assets/poliscon-logo.png';
import mascot from '../assets/richard-mascote.png';
import './InteractiveHero.css';

const InteractiveHero = ({ onCtaClick }) => {
  const heroRef = useRef(null);
  const mascotRef = useRef(null);
  const buttonRef = useRef(null);

  // Pseudo-magnetic effect for the button
  useEffect(() => {
    const btn = buttonRef.current;
    if (!btn) return;

    const handleMouseMove = (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);
      
      // Calculate distance
      const distance = Math.hypot(x, y);
      if (distance < 120) {
        gsap.to(btn, {
          x: x * 0.4,
          y: y * 0.4,
          scale: 1.05,
          duration: 0.3,
          ease: 'power2.out',
        });
      } else {
        gsap.to(btn, {
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.5,
          ease: 'elastic.out(1, 0.3)',
        });
      }
    };

    const handleMouseLeave = () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.5,
        ease: 'elastic.out(1, 0.3)',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    btn.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (btn) btn.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Parallax effect on mascot based on mouse position
  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const xOffset = (clientX - window.innerWidth / 2) * 0.03;
      const yOffset = (clientY - window.innerHeight / 2) * 0.03;

      if (mascotRef.current) {
        gsap.to(mascotRef.current, {
          x: xOffset,
          y: yOffset,
          rotateY: xOffset * 0.5,
          rotateX: -yOffset * 0.5,
          duration: 0.6,
          ease: 'power2.out',
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section ref={heroRef} className="hero-section">
      <div className="hero-glow-1"></div>
      <div className="hero-glow-2"></div>
      
      <div className="section-container hero-container">
        {/* Logo Póliscon */}
        <motion.div 
          className="hero-logo-wrapper"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <img src={logo} alt="Póliscon Logo" className="hero-logo" />
        </motion.div>

        {/* Mascot Richard (Hero Version) */}
        <motion.div 
          className="hero-mascot-container"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mascot-orb-bg"></div>
          <div ref={mascotRef} className="hero-mascot-wrapper">
            <img src={mascot} alt="Richard Mascot" className="hero-mascot" />
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="hero-content">
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            A inteligência que transforma <br />
            <span className="text-gradient-gold">informação em produtividade.</span>
          </motion.h1>

          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            Dashboard Inteligente + Richard IA
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="hero-cta-wrapper"
          >
            <button 
              ref={buttonRef} 
              onClick={onCtaClick} 
              className="btn-primary hero-btn"
            >
              Conheça a solução
            </button>
          </motion.div>
        </div>
      </div>

      {/* Down indicator */}
      <motion.div 
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <span className="mouse-wheel"></span>
      </motion.div>
    </section>
  );
};

export default InteractiveHero;
