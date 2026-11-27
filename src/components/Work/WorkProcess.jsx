import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useI18n } from '../../i18n/index.jsx';
import './WorkProcess.css';

// As etapas ficam em src/i18n ("process.steps")
const WorkProcess = () => {
  const { t } = useI18n();
  const steps = t('process.steps');
  const gridRef = useRef(null);
  // Quando a linha passa por cada etapa, o marcador "acende"
  const lit = useInView(gridRef, { once: true, margin: '-80px' });

  return (
    <section className="process-section" id="process">
      <div className="process-container">
        <header className="section-head">
          <h2>{t('process.title')}</h2>
          <p>{t('process.lead')}</p>
        </header>

        <ol className={`process-grid ${lit ? 'lit' : ''}`} ref={gridRef}>
          <li className="process-line" aria-hidden="true">
            <motion.span
              className="process-line-fill"
              initial={{ scaleX: 0 }}
              animate={lit ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
            />
          </li>

          {steps.map((step, index) => (
            <li className="process-step" key={step.title} style={{ '--d': `${0.15 + index * 0.32}s` }}>
              <span className="step-node" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default WorkProcess;
