import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import mascot from '../assets/richard-mascote.png';
import './RichardShowcase.css';

const RichardShowcase = () => {
  const containerRef = useRef(null);
  const cardRef = useRef(null);
  const shadowRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const card = cardRef.current;
    const shadow = shadowRef.current;
    if (!container || !card || !shadow) return;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Calculate tilt angles based on mouse position relative to container center
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateY = ((x - centerX) / centerX) * 15; // Max 15 degrees tilt
      const rotateX = -((y - centerY) / centerY) * 15;

      // Calculate parallax translation for floating tags
      const px = ((x - centerX) / centerX) * 10;
      const py = ((y - centerY) / centerY) * 10;

      gsap.to(card, {
        rotateY: rotateY,
        rotateX: rotateX,
        x: px * 0.5,
        y: py * 0.5,
        duration: 0.5,
        ease: 'power2.out',
      });

      // Opposite movement for shadow to create depth
      gsap.to(shadow, {
        x: -px * 0.8,
        y: -py * 0.8 + 20, // default offset y
        scale: 1 - Math.abs(rotateX) * 0.005,
        opacity: 0.6 + (rotateX > 0 ? 0.1 : -0.1),
        duration: 0.5,
        ease: 'power2.out',
      });

      // Target floating badges
      const badges = container.querySelectorAll('.floating-badge');
      badges.forEach((badge, idx) => {
        const factor = (idx + 1) * 1.5;
        gsap.to(badge, {
          x: px * factor,
          y: py * factor,
          duration: 0.6,
          ease: 'power2.out',
        });
      });
    };

    const handleMouseLeave = () => {
      gsap.to(card, {
        rotateY: 0,
        rotateX: 0,
        x: 0,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
      });

      gsap.to(shadow, {
        x: 0,
        y: 20,
        scale: 1,
        opacity: 0.6,
        duration: 0.8,
        ease: 'power2.out',
      });

      const badges = container.querySelectorAll('.floating-badge');
      badges.forEach((badge) => {
        gsap.to(badge, {
          x: 0,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
        });
      });
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <section className="richard-showcase-section">
      <div className="section-container showcase-grid">
        
        {/* Left Side: Copy */}
        <div className="showcase-content">
          <span className="section-tag">A Inteligência Artificial</span>
          <h2 className="showcase-title">
            Conheça o <span className="text-gradient-gold">Richard IA</span>
          </h2>
          <p className="showcase-description">
            O Richard IA é mais do que um assistente de conversação comum. Ele é o cérebro cognitivo da Póliscon, programado para entender as regras internas, dados operacionais e o histórico da empresa de forma instantânea.
          </p>
          
          <div className="features-list">
            <div className="feature-item">
              <div className="feature-number text-gradient-gold">01</div>
              <div>
                <h4>Base de Conhecimento Unificada</h4>
                <p>Acessa documentos de regimentos, atas e manuais em milissegundos para fornecer respostas 100% precisas.</p>
              </div>
            </div>
            
            <div className="feature-item">
              <div className="feature-number text-gradient-gold">02</div>
              <div>
                <h4>Memória e Contexto</h4>
                <p>Mantém o histórico dos atendimentos anteriores, garantindo consistência nas respostas e no suporte.</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-number text-gradient-gold">03</div>
              <div>
                <h4>Segurança de Dados</h4>
                <p>Desenvolvido sob rígidos padrões de acesso, garantindo que informações sensíveis só sejam acessadas por pessoas autorizadas.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive 3D Parallax Mascot */}
        <div ref={containerRef} className="mascot-interactive-area">
          <div className="mascot-bg-glow"></div>
          
          {/* Dynamic Shadow */}
          <div ref={shadowRef} className="mascot-dynamic-shadow"></div>

          {/* Floating Badges */}
          <div className="floating-badge badge-1 glass-panel">
            <span className="badge-dot dot-blue"></span>
            Base de Dados
          </div>
          <div className="floating-badge badge-2 glass-panel">
            <span className="badge-dot dot-gold"></span>
            Gemini IA
          </div>
          <div className="floating-badge badge-3 glass-panel">
            <span className="badge-dot dot-green"></span>
            Memória Ativa
          </div>

          {/* Mascot Wrapper */}
          <div ref={cardRef} className="mascot-3d-card">
            <img src={mascot} alt="Richard Mascote" className="mascot-showcase-img" loading="lazy" />
          </div>
        </div>

      </div>
    </section>
  );
};

export default RichardShowcase;
