import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';
import confetti from 'canvas-confetti';
import './ClosingCall.css';

const ClosingCall = () => {
  const [approved, setApproved] = useState(false);

  const handleApprove = () => {
    // Beautiful premium confetti cascade
    const duration = 4 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 7,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.8 },
        colors: ['#ECC278', '#C99638', '#3b82f6', '#ffffff']
      });
      confetti({
        particleCount: 7,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.8 },
        colors: ['#ECC278', '#C99638', '#3b82f6', '#ffffff']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());

    setApproved(true);
  };

  return (
    <section className="closing-section">
      <div className="closing-glow"></div>
      
      <div className="section-container closing-container text-center">
        <AnimatePresence mode="wait">
          {!approved ? (
            <motion.div 
              key="cta"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.8 }}
              className="cta-block"
            >
              <span className="section-tag">Decisão Operacional</span>
              <h1 className="closing-title">
                Vamos transformar a forma como a <br />
                <span className="text-gradient-gold">Póliscon trabalha?</span>
              </h1>
              <p className="closing-desc">
                Automatize tarefas mecânicas, centralize o conhecimento dos condomínios e proporcione um suporte operacional de alto padrão.
              </p>

              <div className="closing-actions">
                <button onClick={handleApprove} className="btn-primary approve-btn">
                  Aprovar Projeto
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -40 }}
              transition={{ type: 'spring', damping: 20, stiffness: 80 }}
              className="success-block glass-panel premium-thank-you"
            >
              <div className="emblem-wrapper">
                <div className="emblem-glow"></div>
                <FiCheckCircle className="success-check-icon" />
              </div>
              <h2 className="success-title text-gradient-gold">Projeto Confirmado</h2>
              <p className="thank-you-message">
                Obrigado pela oportunidade de apresentar esta solução. <br />
                Estamos prontos para transformar a gestão da Póliscon através da tecnologia.
              </p>
              <div className="success-divider"></div>
              <p className="success-footer-note">
                Nossa equipe entrará em contato para dar início às etapas de implantação.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <footer className="footer-credits">
        <p>© 2026 Póliscon Serviços Condominiais. Todos os direitos reservados. Proposta Desenvolvida por Richard IA Lab.</p>
      </footer>
    </section>
  );
};

export default ClosingCall;
