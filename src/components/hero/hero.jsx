import React from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { whatsappLink } from '../../config/site';
import { useI18n } from '../../i18n/index.jsx';
import './hero.css';

// A foto fica em /public/img (pré-carregada no index.html)
const FOTO = '/img/anabelly-passos.webp';

// Marcas da régua, a cada 100px, como numa ferramenta de design
const RULER = Array.from({ length: 21 }, (_, i) => i * 100);

// Ponteiro de mouse no estilo "multiplayer" do Figma
const Cursor = ({ label, className }) => (
  <span className={`cursor ${className}`} aria-hidden="true">
    <svg width="18" height="20" viewBox="0 0 18 20" fill="none">
      <path d="M1.5 1.5 16 9.2l-6.6 1.7-3.2 6.6L1.5 1.5Z" fill="currentColor" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
    <span className="cursor-label">{label}</span>
  </span>
);

const Hero = () => {
  const { t } = useI18n();
  return (
  <section className="hero" id="inicio">
    <div className="hero-ruler" aria-hidden="true">
      {RULER.map((n) => (
        <span key={n} style={{ left: `${n}px` }}>{n}</span>
      ))}
    </div>

    <div className="hero-inner">
      <div className="hero-copy">
        <p className="hero-status">
          <span className="status-dot" aria-hidden="true" />
          {t('site.availability')}
          <span className="hero-place">{t('globe.home')}</span>
        </p>

        <h1>{t('hero.title')}</h1>

        <p className="hero-lead">{t('hero.lead')}</p>

        <div className="hero-btns">
          <a href="#portfolio" className="btn-pink">
            {t('hero.ctaProjects')} <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <a href={whatsappLink(t('site.whatsappMsg'))} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <MessageCircle size={18} aria-hidden="true" /> {t('hero.ctaWhats')}
          </a>
          <Cursor label={t('hero.you')} className="cursor-you" />
        </div>
      </div>

      <figure className="hero-figure">
        <span className="frame-name" aria-hidden="true">anabelly-passos.webp</span>
        <div className="frame">
          <img
            src={FOTO}
            alt={t('hero.alt')}
            width="640"
            height="800"
            fetchPriority="high"
            decoding="async"
          />
          <span className="sel" aria-hidden="true">
            <i /><i /><i /><i /><i /><i /><i /><i />
          </span>
          <span className="frame-size" aria-hidden="true">640 × 800</span>
        </div>
        <Cursor label="Anabelly" className="cursor-ana" />
      </figure>
    </div>
  </section>
  );
};

export default Hero;
