import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiTrendingUp, FiActivity, FiUsers, FiClock, FiCheckCircle } from 'react-icons/fi';
import './DashboardPreview.css';

gsap.registerPlugin(ScrollTrigger);

const DashboardPreview = () => {
  const containerRef = useRef(null);
  const chartPathRef = useRef(null);
  const stat1Ref = useRef(null);
  const stat2Ref = useRef(null);
  const stat3Ref = useRef(null);

  useEffect(() => {
    // Stat counters animation with GSAP ScrollTrigger
    const stats = [
      { ref: stat1Ref, endVal: 14820, prefix: '', suffix: '' },
      { ref: stat2Ref, endVal: 98.6, prefix: '', suffix: '%' },
      { ref: stat3Ref, endVal: 1.8, prefix: '', suffix: ' min' }
    ];

    stats.forEach(stat => {
      if (!stat.ref.current) return;
      
      gsap.fromTo(stat.ref.current, 
        { textContent: 0 },
        {
          textContent: stat.endVal,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: stat.ref.current,
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          snap: { textContent: stat.endVal % 1 === 0 ? 1 : 0.1 },
          onUpdate: function() {
            const val = parseFloat(this.targets()[0].textContent);
            this.targets()[0].textContent = stat.prefix + val.toLocaleString('pt-BR', {
              minimumFractionDigits: stat.endVal % 1 === 0 ? 0 : 1,
              maximumFractionDigits: stat.endVal % 1 === 0 ? 0 : 1
            }) + stat.suffix;
          }
        }
      );
    });

    // Chart path animation
    if (chartPathRef.current) {
      const pathLength = chartPathRef.current.getTotalLength();
      gsap.fromTo(chartPathRef.current,
        { strokeDashoffset: pathLength, strokeDasharray: pathLength },
        {
          strokeDashoffset: 0,
          duration: 2.5,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: chartPathRef.current,
            start: 'top 80%'
          }
        }
      );
    }

    // Floating cards GSAP entrances
    const cards = gsap.utils.toArray('.dashboard-kpi-card, .dashboard-widget');
    gsap.fromTo(cards,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.dashboard-grid',
          start: 'top 75%'
        }
      }
    );

  }, []);

  return (
    <section ref={containerRef} className="dashboard-section">
      <div className="section-container">
        
        {/* Header */}
        <div className="dashboard-header text-center">
          <span className="section-tag">Controle Absoluto</span>
          <h2 className="dashboard-title">
            O <span className="text-gradient-gold">Dashboard Inteligente</span> da Póliscon
          </h2>
          <p className="dashboard-desc">
            Visualize o fluxo operacional em tempo real, acompanhe a produtividade das equipes e tome decisões baseadas em dados consolidados.
          </p>
        </div>

        {/* Dashboard Frame */}
        <div className="dashboard-wrapper glass-panel">
          {/* Top Bar / Header */}
          <div className="db-topbar">
            <div className="db-dots">
              <span className="db-dot dot-red"></span>
              <span className="db-dot dot-yellow"></span>
              <span className="db-dot dot-green"></span>
            </div>
            <div className="db-title-bar">Poliscon Operations Hub v2.1</div>
            <div className="db-status-badge">
              <span className="pulse-green"></span> Live Monitoring
            </div>
          </div>

          <div className="dashboard-grid">
            
            {/* KPI Cards Row */}
            <div className="dashboard-kpi-card glass-panel">
              <div className="kpi-icon-wrapper blue-glow">
                <FiUsers className="kpi-icon" />
              </div>
              <div className="kpi-details">
                <span className="kpi-label">Atendimentos Efetuados</span>
                <h3 ref={stat1Ref} className="kpi-value">0</h3>
                <span className="kpi-trend text-green"><FiTrendingUp /> +12.4% este mês</span>
              </div>
            </div>

            <div className="dashboard-kpi-card glass-panel">
              <div className="kpi-icon-wrapper gold-glow">
                <FiCheckCircle className="kpi-icon" />
              </div>
              <div className="kpi-details">
                <span className="kpi-label">Índice de Satisfação</span>
                <h3 ref={stat2Ref} className="kpi-value">0%</h3>
                <span className="kpi-trend text-green"><FiTrendingUp /> Recorde histórico</span>
              </div>
            </div>

            <div className="dashboard-kpi-card glass-panel">
              <div className="kpi-icon-wrapper green-glow">
                <FiClock className="kpi-icon" />
              </div>
              <div className="kpi-details">
                <span className="kpi-label">Tempo Médio de Resposta</span>
                <h3 ref={stat3Ref} className="kpi-value">0 min</h3>
                <span className="kpi-trend text-green">-45% após Richard IA</span>
              </div>
            </div>

            {/* Central Chart Area */}
            <div className="dashboard-widget chart-widget glass-panel">
              <div className="widget-header">
                <h4>Produtividade Operacional (Histórico)</h4>
                <div className="chart-legend">
                  <span className="legend-item"><span className="legend-dot blue"></span> Tradicional</span>
                  <span className="legend-item"><span className="legend-dot gold"></span> Com Richard IA</span>
                </div>
              </div>
              <div className="chart-container">
                <svg className="dashboard-svg-chart" viewBox="0 0 500 200">
                  <defs>
                    <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ECC278" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#ECC278" stopOpacity="0.0" />
                    </linearGradient>
                    <linearGradient id="blueGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Grid Lines */}
                  <line x1="0" y1="40" x2="500" y2="40" stroke="rgba(255,255,255,0.03)" />
                  <line x1="0" y1="90" x2="500" y2="90" stroke="rgba(255,255,255,0.03)" />
                  <line x1="0" y1="140" x2="500" y2="140" stroke="rgba(255,255,255,0.03)" />

                  {/* Blue line (Tradicional) */}
                  <path
                    d="M 0 160 Q 100 150 200 130 T 300 140 T 400 120 T 500 110"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="2"
                    strokeOpacity="0.5"
                  />
                  <path
                    d="M 0 160 Q 100 150 200 130 T 300 140 T 400 120 T 500 110 L 500 200 L 0 200 Z"
                    fill="url(#blueGlow)"
                  />

                  {/* Gold line (Richard IA - Destaque) */}
                  <path
                    ref={chartPathRef}
                    d="M 0 160 Q 100 120 200 60 T 300 80 T 400 30 T 500 15"
                    fill="none"
                    stroke="url(#chartGlowGrad)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  
                  {/* Fill Area Gold */}
                  <path
                    d="M 0 160 Q 100 120 200 60 T 300 80 T 400 30 T 500 15 L 500 200 L 0 200 Z"
                    fill="url(#chartGlow)"
                    pointerEvents="none"
                  />

                  <linearGradient id="chartGlowGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#ECC278" />
                    <stop offset="100%" stopColor="#C99638" />
                  </linearGradient>
                </svg>
              </div>
            </div>

            {/* Sidebar Widget - Goal Tracking */}
            <div className="dashboard-widget goal-widget glass-panel">
              <h4>Meta Operacional</h4>
              <div className="radial-progress-container">
                <svg className="radial-svg" viewBox="0 0 100 100">
                  <circle className="radial-bg" cx="50" cy="50" r="40" />
                  <motion.circle
                    className="radial-fill"
                    cx="50"
                    cy="50"
                    r="40"
                    initial={{ strokeDashoffset: 251.2 }}
                    whileInView={{ strokeDashoffset: 251.2 - (251.2 * 92) / 100 }}
                    viewport={{ once: true }}
                    transition={{ duration: 2, ease: 'easeOut', delay: 0.5 }}
                  />
                </svg>
                <div className="radial-label">
                  <span className="label-num">92%</span>
                  <span className="label-text">Resoluções</span>
                </div>
              </div>
              <div className="goal-footer text-center">
                <p>92% das perguntas frequentes respondidas de forma autônoma pela IA.</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default DashboardPreview;
