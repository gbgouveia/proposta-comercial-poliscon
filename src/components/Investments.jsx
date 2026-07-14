import React from 'react';
import { motion } from 'framer-motion';
import { FiCheck, FiCpu, FiLayout } from 'react-icons/fi';
import './Investments.css';

const Investments = () => {
  const setupFeatures = [
    "Configuração completa de servidores e banco Firebase",
    "Modelagem e estruturação do banco de dados operacional",
    "Carregamento e indexação inicial das bases de conhecimento",
    "Design e deploy da interface administrativa (Dashboard)",
    "Integração do Richard IA com APIs cognitivas avançadas",
    "Treinamento de uso inicial e onboarding da equipe"
  ];

  const maintenanceFeatures = [
    "Até 2 manutenções corretivas ou evolutivas por mês dentro do sistema",
    "Correções de bugs",
    "Pequenos ajustes de layout",
    "Atualizações de compatibilidade",
    "Melhorias de desempenho",
    "Suporte técnico durante o período contratado"
  ];

  return (
    <section className="investments-section">
      <div className="section-container">
        
        {/* Header */}
        <div className="investments-header text-center">
          <span className="section-tag">Viabilidade Comercial</span>
          <h2 className="investments-title">Investimento Claro e Planejado</h2>
          <p className="investments-desc">
            Uma estrutura comercial direta, sem taxas ocultas, desenhada para trazer o maior retorno sobre investimento operacional.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="pricing-grid">
          
          {/* Implantação Completa */}
          <motion.div 
            className="pricing-card glass-panel setup-plan"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="pricing-badge">Implantação Completa</div>
            
            <div className="card-top">
              <h3 className="plan-title">Proposta de Start</h3>
              <p className="plan-subtitle">Tudo o que a Póliscon precisa para iniciar a transformação digital.</p>
              
              <div className="modules-breakdown">
                <div className="module-item">
                  <div className="module-icon"><FiLayout /></div>
                  <div className="module-text">
                    <span>Dashboard Inteligente</span>
                    <strong>R$ 2.000,00</strong>
                  </div>
                </div>
                <div className="module-item">
                  <div className="module-icon"><FiCpu /></div>
                  <div className="module-text">
                    <span>Richard IA</span>
                    <strong>R$ 2.000,00</strong>
                  </div>
                </div>
              </div>

              <div className="price-display highlight-price">
                <span className="price-label">Valor Total da Implantação</span>
                <span className="price-value text-gradient-gold">R$ 4.000,00</span>
              </div>
            </div>

            <div className="card-divider"></div>

            <div className="card-bottom">
              <h4>O que está incluso:</h4>
              <ul className="features-list-pricing">
                {setupFeatures.map((feat, idx) => (
                  <li key={idx}>
                    <FiCheck className="check-icon text-gold" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Plano de Evolução Contínua */}
          <motion.div 
            className="pricing-card glass-panel evolution-plan"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="card-top">
              <h3 className="plan-title">Plano de Evolução Contínua</h3>
              <p className="plan-subtitle">Manter seu ecossistema digital refinado, seguro e em constante evolução.</p>

              <div className="price-display margin-top-db">
                <span className="price-label">Plano Mensal</span>
                <span className="price-value text-gradient-blue">R$ 200,00<span className="month-label">/mês</span></span>
              </div>
            </div>

            <div className="card-divider"></div>

            <div className="card-bottom">
              <h4>O que está incluso no plano:</h4>
              <ul className="features-list-pricing">
                {maintenanceFeatures.map((feat, idx) => (
                  <li key={idx}>
                    <FiCheck className="check-icon text-blue" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <div className="maintenance-note">
                "Demandas que excederem as duas manutenções mensais poderão ser orçadas separadamente, mediante aprovação."
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Investments;
