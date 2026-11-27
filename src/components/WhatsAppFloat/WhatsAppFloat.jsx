import React, { useEffect, useState } from 'react';
import { whatsappLink } from '../../config/site';
import { useI18n } from '../../i18n/index.jsx';
import './WhatsAppFloat.css';

// Ícone: balão de conversa com telefone (desenhado aqui, sem biblioteca)
const Icon = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path
      d="M16 3.5C9.1 3.5 3.5 9 3.5 15.8c0 2.4.7 4.6 1.9 6.5L3.6 28.5l6.4-1.7a12.6 12.6 0 0 0 6 1.5c6.9 0 12.5-5.5 12.5-12.3S22.9 3.5 16 3.5Z"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path
      d="M12.2 9.8c-.3-.6-.6-.6-.9-.6h-.8c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.4 3.6 1.5 3.9c.2.3 2.6 4.1 6.4 5.6 3.2 1.2 3.8 1 4.5.9.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.2-.4-.3-.7-.4l-2.6-1.3c-.3-.1-.6-.2-.9.2l-1.2 1.5c-.2.3-.4.3-.8.1-.4-.2-1.5-.6-2.9-1.8-1.1-1-1.8-2.1-2-2.5-.2-.4 0-.6.2-.7l.6-.7c.2-.2.3-.4.4-.6.1-.3.1-.5 0-.7l-1.2-2.9Z"
      fill="currentColor"
    />
  </svg>
);

const WhatsAppFloat = () => {
  const { t } = useI18n();
  const [show, setShow] = useState(false);
  const [hint, setHint] = useState(false);

  useEffect(() => {
    // entra depois de um instante e mostra o balão uma vez, por alguns segundos
    const t1 = setTimeout(() => setShow(true), 1200);
    const t2 = setTimeout(() => setHint(true), 4200);
    const t3 = setTimeout(() => setHint(false), 10200);
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, []);

  return (
    <a
      href={whatsappLink(t('site.whatsappMsg'))}
      target="_blank"
      rel="noopener noreferrer"
      className={`wa-float ${show ? 'is-in' : ''} ${hint ? 'has-hint' : ''}`}
      aria-label={t('whatsapp.aria')}
    >
      <span className="wa-hint" aria-hidden="true">
        {t('whatsapp.hint')}
        <small>{t('whatsapp.hintSmall')}</small>
      </span>
      <span className="wa-btn">
        <span className="wa-ring" aria-hidden="true" />
        <span className="wa-ring wa-ring-2" aria-hidden="true" />
        <Icon />
        <span className="wa-dot" aria-hidden="true" />
      </span>
    </a>
  );
};

export default WhatsAppFloat;
