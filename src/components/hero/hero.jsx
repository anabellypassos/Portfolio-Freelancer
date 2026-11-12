import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, Code, Layout, Target } from 'lucide-react';
import { SITE, whatsappLink } from '../../config/site';
import './hero.css';

// Imagens de fundo otimizadas (WebP) — ficam em /public/img
const slides = ['/img/hero-1.webp', '/img/hero-2.webp', '/img/hero-3.webp'];

const cards = [
  { icon: Code, title: 'Desenvolvimento', sub: 'Sites e Sistemas' },
  { icon: Layout, title: 'UI · UX Design', sub: 'Interfaces que encantam' },
  { icon: Target, title: 'Estratégia Digital', sub: 'Foco em conversão' },
];

const Hero = () => {
  const sectionRef = useRef(null);

  // A malha de pontos "acende" em volta do mouse (só em computador)
  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const el = sectionRef.current;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <section className="hero-section" id="inicio" ref={sectionRef} onPointerMove={onPointerMove}>
      {/* Fundo com troca suave de imagens (CSS puro, sem biblioteca) */}
      <div className="hero-background-slider" aria-hidden="true">
        {slides.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`bg-slide bg-slide-${i + 1}`}
            width="1920"
            height="960"
            fetchPriority={i === 0 ? 'high' : 'low'}
            decoding="async"
          />
        ))}
        <div className="hero-grid-overlay" />
        <div className="hero-grid-glow" />
      </div>

      <div className="hero-container">
        <div className="hero-grid">
          <motion.div
            className="hero-text"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-badge">
              <span className="status-dot" aria-hidden="true" />
              <span>{SITE.availability}</span>
              <span className="badge-mono">{SITE.city} · {SITE.state}</span>
            </div>

            <h1>
              Sites, Sistemas e <span>Experiências Digitais</span> que conectam e vendem
              <span className="hero-caret" aria-hidden="true" />
            </h1>
            <p>
              Desenvolvimento de sites, sistemas web e interfaces estratégicas com foco em
              performance, usabilidade e conversão.
            </p>

            <div className="hero-btns">
              <a href="#portfolio" className="btn-pink">
                Ver projetos <ArrowUpRight size={20} aria-hidden="true" />
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-outline">
                Falar no WhatsApp <MessageCircle size={20} aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Espaço reservado para a foto que está na imagem de fundo */}
          <div className="hero-person" aria-hidden="true" />

          <div className="hero-cards">
            {cards.map(({ icon: Icon, title, sub }, i) => (
              <motion.div
                className="card-item"
                key={title}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="c-icon"><Icon size={22} aria-hidden="true" /></div>
                <div className="c-txt"><strong>{title}</strong><span>{sub}</span></div>
              </motion.div>
            ))}

            <motion.div
              className="card-float-pink"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <span>Soluções completas do planejamento à entrega</span>
            </motion.div>
          </div>
        </div>
      </div>

      <a href="#servicos" className="hero-scroll" aria-label="Rolar para os serviços">
        <span className="hero-scroll-mouse"><span /></span>
        <span className="hero-scroll-label">scroll</span>
      </a>
    </section>
  );
};

export default Hero;
