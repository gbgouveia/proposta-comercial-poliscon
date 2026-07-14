import React from 'react';
import { motion } from 'framer-motion';
import { FiLogIn, FiSearch, FiDatabase, FiCpu, FiMessageSquare, FiSmile } from 'react-icons/fi';
import './DataTimeline.css';

const DataTimeline = () => {
  const steps = [
    {
      icon: <FiLogIn />,
      title: "1. Autenticação Segura",
      desc: "O colaborador da Póliscon efetua login com credenciais criptografadas de forma rápida.",
      color: "blue"
    },
    {
      icon: <FiSearch />,
      title: "2. Entrada de Consulta",
      desc: "Digita uma dúvida sobre atas, regimentos ou procedimentos operacionais no chat.",
      color: "gold"
    },
    {
      icon: <FiDatabase />,
      title: "3. Varredura Firebase",
      desc: "O Richard faz uma busca otimizada nas bases de conhecimento exclusivas do condomínio.",
      color: "blue"
    },
    {
      icon: <FiCpu />,
      title: "4. Cérebro Gemini IA",
      desc: "A inteligência artificial processa o contexto legal e redige uma resposta precisa.",
      color: "gold"
    },
    {
      icon: <FiMessageSquare />,
      title: "5. Resposta Imediata",
      desc: "O Richard responde em segundos no chat com links de referência e detalhes estruturados.",
      color: "green"
    },
    {
      icon: <FiSmile />,
      title: "6. Resolução Eficiente",
      desc: "O colaborador atende o morador rapidamente, elevando a produtividade do time.",
      color: "green"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className="timeline-section">
      <div className="section-container">
        
        {/* Header */}
        <div className="timeline-header text-center">
          <span className="section-tag">Fluxo de Dados</span>
          <h2 className="timeline-title">Como o Richard IA Funciona?</h2>
          <p className="timeline-desc">
            Uma jornada de milissegundos que conecta a dúvida do colaborador com a resposta certa através de tecnologia de ponta.
          </p>
        </div>

        {/* Timeline Grid */}
        <motion.div 
          className="timeline-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Central Progress Line */}
          <div className="timeline-line-wrapper">
            <motion.div 
              className="timeline-progress-line"
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </div>

          {steps.map((step, idx) => (
            <motion.div 
              key={idx} 
              className={`timeline-step-card ${idx % 2 === 0 ? 'left-side' : 'right-side'}`}
              variants={itemVariants}
            >
              {/* Connector Node */}
              <div className={`timeline-node node-${step.color}`}>
                {step.icon}
              </div>

              {/* Card Panel */}
              <div className="step-card-content glass-panel">
                <div className={`step-bar bar-${step.color}`}></div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default DataTimeline;
