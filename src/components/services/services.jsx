import React from 'react';
import { Code2, ShoppingBag, LayoutDashboard, Smartphone, PenTool } from 'lucide-react';
import { useI18n } from '../../i18n/index.jsx';
import './services.css';

// Os textos ficam em src/i18n ("services.items"), na mesma ordem dos ícones
const ICONS = [Code2, ShoppingBag, LayoutDashboard, Smartphone, PenTool];

const Services = () => {
  const { t } = useI18n();
  return (
    <section className="services-section" id="servicos">
      <div className="services-container">
        <header className="section-head">
          <h2>{t('services.title')}</h2>
          <p>{t('services.lead')}</p>
        </header>

        <div className="services-grid">
          {t('services.items').map(({ title, description, tags }, i) => {
            const Icon = ICONS[i];
            return (
              <article className="service-card" key={title}>
                <span className="service-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.75} />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
                <ul className="service-tags" aria-label={t('services.includes')}>
                  {tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
