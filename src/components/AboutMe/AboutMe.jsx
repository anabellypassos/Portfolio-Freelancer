import React from 'react';
import { Check } from 'lucide-react';
import Terminal from '../Terminal/Terminal.jsx';
import { useI18n } from '../../i18n/index.jsx';
import './AboutMe.css';

const AboutMe = () => {
  const { t } = useI18n();
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-content">
          <h2>{t('about.title')}</h2>
          <p className="about-subtitle">{t('about.subtitle')}</p>

          <div className="about-text">
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
          </div>

          <ul className="about-features">
            {t('about.features').map((text) => (
              <li key={text}>
                <Check size={16} strokeWidth={2.25} aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="about-terminal">
          <Terminal />
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
