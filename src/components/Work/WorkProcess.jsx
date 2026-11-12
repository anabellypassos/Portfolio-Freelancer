import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MessageSquare, ClipboardList, PenTool, Code2, Rocket } from 'lucide-react';
import './WorkProcess.css';
import Scramble from '../Scramble/Scramble.jsx';

const steps = [
  { 
    number: '01', 
    title: 'Descoberta', 
    desc: 'Entendo seu negócio, objetivos e público-alvo.', 
    icon: MessageSquare 
  },
  { 
    number: '02', 
    title: 'Planejamento', 
    desc: 'Defino a estratégia, estrutura e experiências.', 
    icon: ClipboardList 
  },
  { 
    number: '03', 
    title: 'Design', 
    desc: 'Crio layouts modernos e interfaces intuitivas.', 
    icon: PenTool 
  },
  { 
    number: '04', 
    title: 'Desenvolvimento', 
    desc: 'Transformo o design em código de qualidade.', 
    icon: Code2 
  },
  { 
    number: '05', 
    title: 'Entrega & Suporte', 
    desc: 'Lançamento e suporte contínuo para evoluir.', 
    icon: Rocket 
  },
];

const WorkProcess = () => {
  const gridRef = useRef(null);
  // Quando a linha passa por cada etapa, o círculo "acende" com um pulso
  const lit = useInView(gridRef, { once: true, margin: '-80px' });

  return (
    <section className="process-section" id="process">
      <div className="process-container">
        
        {/* Título da Seção */}
        <div className="process-header">
          <span className="eyebrow"><Scramble text="processo" /></span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Como eu trabalho
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Um processo claro, estratégico e colaborativo.
          </motion.p>
        </div>

        {/* Grid de Passos */}
        <div className={`process-grid ${lit ? 'lit' : ''}`} ref={gridRef}>
          {/* Linha que se "desenha" ao rolar a página (apenas desktop) */}
          <div className="process-line" aria-hidden="true">
            <motion.span
              className="process-line-fill"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
            />
          </div>

          {steps.map((step, index) => (
            <motion.div 
              className="process-step"
              key={index}
              style={{ '--d': `${0.25 + index * 0.32}s` }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.25 }} // Efeito cascata acompanhando a linha
            >
              <div className="icon-container">
                <div className="icon-circle">
                  <step.icon size={32} strokeWidth={1.5} />
                </div>
                <span className="step-badge" aria-hidden="true">{step.number}</span>
              </div>

              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkProcess;