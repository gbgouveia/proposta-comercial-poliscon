import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSend, FiUser, FiInfo, FiDatabase, FiCpu, FiClock, FiShield, FiSliders } from 'react-icons/fi';
import mascot from '../assets/richard-mascote.png';
import './RichardChat.css';

const RichardChat = () => {
  const [messages, setMessages] = useState([
    { sender: 'richard', text: 'Olá! Sou o Richard IA. Como posso te ajudar com a gestão condominial da Póliscon hoje?', time: '09:41' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [activeFeature, setActiveFeature] = useState('ia');
  const chatEndRef = useRef(null);

  const dialogs = {
    regimento: [
      { q: "Qual a regra para o salão de festas no Condomínio Vista Alegre?", label: "Regra Salão de Festas" },
      {
        r: "Buscando no **Regimento Interno (Art. 12)** do Vista Alegre... 🔍\n\nO salão de festas pode ser reservado de terça a domingo, das 09h às 22h. A taxa de reserva é de **R$ 180,00** e será inclusa na próxima taxa condominial.",
        feature: 'base'
      }
    ],
    obras: [
      { q: "Quais documentos preciso para aprovar uma obra na unidade?", label: "Documentos para Obra" },
      {
        r: "Verificando diretrizes da **Convenção do Condomínio**... 📁\n\nVocê precisa apresentar:\n1. **ART ou RRT** assinada pelo profissional responsável.\n2. **Cronograma detalhado** da obra.\n3. **Planta com alterações** pretendidas.\n*Lembrando que o horário permitido de barulho é de segunda a sexta, das 08h às 17h.*",
        feature: 'hierarquia'
      }
    ],
    historico: [
      { q: "Existe algum registro de infiltração na fachada do Edifício Jatobá?", label: "Histórico de Infiltrações" },
      {
        r: "Acessando o **Histórico de Ocorrências (Jan/2026)**... 📜\n\nSim, foi registrada uma infiltração na coluna 03 do Jatobá. A empresa Vazamentos S.A. realizou a impermeabilização corretiva e a garantia do serviço é válida até **Dezembro de 2028**.",
        feature: 'historico'
      }
    ]
  };

  const handleQuickQuestion = (key) => {
    if (isTyping) return;
    
    const currentDialog = dialogs[key];
    const userMsg = { sender: 'user', text: currentDialog[0].q, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    // Dynamic delay based on length
    setTimeout(() => {
      setIsTyping(false);
      const reply = currentDialog[1];
      const richardMsg = { 
        sender: 'richard', 
        text: reply.r, 
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      };
      setMessages(prev => [...prev, richardMsg]);
      setActiveFeature(reply.feature);
    }, 1500);
  };

  // Scroll to bottom when messages list updates
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const features = [
    { id: 'base', icon: <FiDatabase />, title: "Base de Conhecimento", desc: "Acesso em milissegundos a atas, regimentos internos e regulamentos de todos os condomínios da Póliscon." },
    { id: 'ia', icon: <FiCpu />, title: "Inteligência Artificial", desc: "Processamento de linguagem natural refinado, garantindo respostas conversacionais humanas e assertivas." },
    { id: 'hierarquia', icon: <FiShield />, title: "Hierarquia & Segurança", desc: "Restrição de acesso a informações financeiras e dados pessoais conforme o perfil do colaborador." },
    { id: 'historico', icon: <FiClock />, title: "Histórico Completo", desc: "Consulta rápida a manutenções anteriores, problemas relatados e prestadores de serviço contratados." },
    { id: 'memoria', icon: <FiSliders />, title: "Memória Ativa", desc: "O Richard lembra do contexto da conversa atual, permitindo perguntas de acompanhamento sem perder o fio da meada." }
  ];

  return (
    <section className="richard-chat-section">
      <div className="section-container chat-layout-grid">
        
        {/* Chat Interface (Left) */}
        <div className="chat-window-wrapper glass-panel">
          {/* Header */}
          <div className="chat-header">
            <div className="chat-avatar-wrapper">
              <img src={mascot} alt="Richard Mini" className="chat-avatar-img" loading="lazy" />
              <span className="avatar-status-dot"></span>
            </div>
            <div className="chat-header-info">
              <h4>Richard IA</h4>
              <span>Assistente Operacional Póliscon</span>
            </div>
            <div className="chat-header-actions">
              <FiInfo className="info-icon" />
            </div>
          </div>

          {/* Messages Screen */}
          <div className="chat-screen">
            <div className="chat-messages-container">
              {messages.map((msg, idx) => (
                <div key={idx} className={`message-row ${msg.sender === 'user' ? 'msg-user' : 'msg-richard'}`}>
                  {msg.sender === 'richard' && (
                    <div className="msg-avatar">
                      <img src={mascot} alt="Richard" loading="lazy" />
                    </div>
                  )}
                  <div className="msg-bubble-wrapper">
                    <div className="msg-bubble">
                      {msg.text.split('\n').map((para, pIdx) => (
                        <p key={pIdx} style={{ margin: pIdx > 0 ? '10px 0 0 0' : 0 }}>
                          {para.split('**').map((chunk, cIdx) => (
                            cIdx % 2 === 1 ? <strong key={cIdx}>{chunk}</strong> : chunk
                          ))}
                        </p>
                      ))}
                    </div>
                    <span className="msg-time">{msg.time}</span>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="message-row msg-richard">
                  <div className="msg-avatar">
                    <img src={mascot} alt="Richard" loading="lazy" />
                  </div>
                  <div className="msg-bubble-wrapper">
                    <div className="msg-bubble typing-bubble">
                      <span className="typing-dot"></span>
                      <span className="typing-dot"></span>
                      <span className="typing-dot"></span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
          </div>

          {/* Quick Questions Row */}
          <div className="chat-quick-actions">
            <span>Perguntas Frequentes:</span>
            <div className="quick-buttons-row">
              <button onClick={() => handleQuickQuestion('regimento')} disabled={isTyping}>
                Salão de Festas
              </button>
              <button onClick={() => handleQuickQuestion('obras')} disabled={isTyping}>
                Aprovar Obras
              </button>
              <button onClick={() => handleQuickQuestion('historico')} disabled={isTyping}>
                Infiltração Jatobá
              </button>
            </div>
          </div>

          {/* Input Bar */}
          <div className="chat-input-bar">
            <input type="text" placeholder="Escreva uma pergunta para o Richard..." disabled />
            <button className="chat-send-btn" disabled>
              <FiSend />
            </button>
          </div>
        </div>

        {/* Features Showcase (Right) */}
        <div className="chat-features-content">
          <span className="section-tag">Funcionalidades do Assistente</span>
          <h2 className="chat-features-title">Inteligência a Serviço da Póliscon</h2>
          <p className="chat-features-desc">
            Equipado com tecnologia avançada do Gemini IA e banco de dados Firebase, o Richard resolve problemas em instantes.
          </p>

          <div className="features-grid-list">
            {features.map((feat) => (
              <div 
                key={feat.id} 
                className={`feature-grid-item glass-panel ${activeFeature === feat.id ? 'active-feature' : ''}`}
                onClick={() => setActiveFeature(feat.id)}
              >
                <div className="feat-icon">{feat.icon}</div>
                <div className="feat-info">
                  <h4>{feat.title}</h4>
                  <p>{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default RichardChat;
