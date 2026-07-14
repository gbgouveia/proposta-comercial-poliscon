import React from 'react';
import { motion } from 'framer-motion';
import { FiAlertTriangle, FiClock, FiDatabase, FiTrendingDown, FiShield } from 'react-icons/fi';
import './ProblemSection.css';

const ProblemSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const challenges = [
    {
      icon: <FiAlertTriangle className="challenge-icon text-red" />,
      title: "Informação Fragmentada",
      desc: "Dados vitais espalhados em dezenas de pastas, emails e sistemas antigos. Encontrar a resposta certa parece uma busca sem fim.",
      tag: "Caos de Dados"
    },
    {
      icon: <FiClock className="challenge-icon text-red" />,
      title: "Desperdício de Tempo",
      desc: "Colaboradores perdendo até 30% do dia de trabalho procurando informações básicas de condomínios e processos internos.",
      tag: "Baixa Produtividade"
    },
    {
      icon: <FiTrendingDown className="challenge-icon text-red" />,
      title: "Perda Histórica",
      desc: "O conhecimento da Póliscon vai embora quando pessoas chave mudam de equipe, deixando lacunas operacionais difíceis de preencher.",
      tag: "Vulnerabilidade"
    },
    {
      icon: <FiShield className="challenge-icon text-red" />,
      title: "Dificuldade de Escalabilidade",
      desc: "Mais clientes significam mais chamados, maior tempo de resposta e sobrecarga inevitável no suporte ao condomínio.",
      tag: "Gargalo"
    }
  ];

  return (
    <section id="storytelling" className="problem-section">
      <div className="section-container">
        
        {/* Header */}
        <div className="problem-header text-center">
          <motion.span 
            className="section-tag"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            O Cenário Atual
          </motion.span>
          <motion.h2 
            className="problem-title"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Os grandes desafios na gestão do <br />
            <span className="highlight-red">conhecimento condominial</span>
          </motion.h2>
          <motion.p 
            className="problem-desc"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            À medida que a Póliscon cresce, a complexidade dos dados aumenta. Métodos tradicionais de busca e armazenamento geram fricção, perda de eficiência e lentidão operacional.
          </motion.p>
        </div>

        {/* Challenges Grid */}
        <motion.div 
          className="challenges-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {challenges.map((challenge, idx) => (
            <motion.div 
              key={idx} 
              className="challenge-card glass-panel interactive-card"
              variants={itemVariants}
            >
              <div className="challenge-card-glow"></div>
              <div className="card-header">
                <span className="card-tag">{challenge.tag}</span>
                {challenge.icon}
              </div>
              <h3 className="challenge-card-title">{challenge.title}</h3>
              <p className="challenge-card-desc">{challenge.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Solution Hook */}
        <div className="solution-transition flex-center flex-col">
          <motion.div 
            className="connector-line"
            initial={{ height: 0 }}
            whileInView={{ height: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          />
          <motion.h3 
            className="solution-hook-title"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Como quebrar esse ciclo de ineficiência?
          </motion.h3>
          <motion.p 
            className="solution-hook-desc"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Apresentamos uma solução integrada que une a precisão de dados visuais com a velocidade da Inteligência Artificial Generativa.
          </motion.p>
        </div>

      </div>
    </section>
  );
};

export default ProblemSection;
