import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiTarget, FiBriefcase, FiZap, FiDatabase, FiAward } from 'react-icons/fi';
import './Benefits.css';

const Benefits = () => {
  const cardRefs = useRef([]);

  const benefitsData = [
    {
      icon: <FiZap />,
      title: "Respostas Instantâneas",
      desc: "Colaboradores encontram regimentos, atas e regras operacionais em menos de 3 segundos, eliminando esperas."
    },
    {
      icon: <FiTrendingUp />,
      title: "Escalabilidade Aumentada",
      desc: "Gerencie mais condomínios e clientes sem precisar aumentar proporcionalmente o time de suporte administrativo."
    },
    {
      icon: <FiTarget />,
      title: "Minimização de Erros",
      desc: "Informações cruzadas com documentos oficiais evitam interpretações erradas e garantem conformidade legal."
    },
    {
      icon: <FiBriefcase />,
      title: "Treinamento Expresso",
      desc: "Reduza pela metade o tempo de onboarding de novos funcionários. Richard IA atua como tutor corporativo 24/7."
    },
    {
      icon: <FiDatabase />,
      title: "Know-how Blindado",
      desc: "O conhecimento acumulado da Póliscon fica centralizado e protegido de forma definitiva, imune à rotatividade."
    },
    {
      icon: <FiAward />,
      title: "Qualidade Premium",
      desc: "Um padrão de atendimento rápido e preciso que impressiona síndicos e condôminos, consolidando sua autoridade."
    }
  ];

  const handleMouseMove = (e, index) => {
    const card = cardRefs.current[index];
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section className="benefits-section">
      <div className="section-container">
        
        {/* Header */}
        <div className="benefits-header text-center">
          <span className="section-tag">Diferenciais de Alto Nível</span>
          <h2 className="benefits-title">O impacto real no dia a dia da Póliscon</h2>
          <p className="benefits-desc">
            Transformação profunda nos processos internos, gerando eficiência imediata para toda a equipe.
          </p>
        </div>

        {/* Benefits Grid */}
        <motion.div 
          className="benefits-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {benefitsData.map((benefit, idx) => (
            <motion.div
              key={idx}
              ref={el => cardRefs.current[idx] = el}
              className="benefit-card glass-panel"
              variants={itemVariants}
              onMouseMove={(e) => handleMouseMove(e, idx)}
            >
              {/* Glow follow background */}
              <div className="benefit-card-glow"></div>

              <div className="benefit-icon-wrapper">
                {benefit.icon}
              </div>
              <h3 className="benefit-card-title">{benefit.title}</h3>
              <p className="benefit-card-desc">{benefit.desc}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Benefits;
