import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { whatsappLink } from '../../config/site';
import { LANGS, useI18n } from '../../i18n/index.jsx';
import './nav-bar.css';

const LINKS = ['servicos', 'portfolio', 'process', 'about', 'mundo', 'avaliacoes', 'contato'];
const HREF = { servicos: '#servicos', portfolio: '#portfolio', process: '#process', about: '#about', mundo: '#mundo', avaliacoes: '#avaliacoes', contato: '#contato' };

// Troca de idioma: links de verdade (/, /en, /es), assim o Google também encontra cada versão
const LangSwitch = () => {
  const { lang, t } = useI18n();
  return (
    <nav className="lang-switch" aria-label={t('nav.language')}>
      {Object.entries(LANGS).map(([code, conf]) => (
        <a
          key={code}
          href={conf.path}
          hrefLang={conf.locale}
          lang={conf.locale}
          aria-current={code === lang ? 'true' : undefined}
          title={conf.name}
        >
          {conf.label}
        </a>
      ))}
    </nav>
  );
};

const NavBar = () => {
  const { t } = useI18n();
  const [menuAberto, setMenuAberto] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const wa = whatsappLink(t('site.whatsappMsg'));

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Trava a rolagem da página enquanto o menu do celular está aberto
  useEffect(() => {
    document.body.style.overflow = menuAberto ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setMenuAberto(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuAberto]);

  const fecharMenu = () => setMenuAberto(false);

  return (
    <header className={`nav-bar-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-bar-container">
        <a href="#inicio" className="nav-bar-logo" aria-label={t('nav.home')}>
          <span className="logo-icon" aria-hidden="true">AP</span>
          <span className="logo-text">
            <span className="brand-name">Anabelly Passos</span>
            <span className="brand-sub">{t('nav.sub')}</span>
          </span>
        </a>

        <nav className="nav-bar-desktop" aria-label={t('nav.main')}>
          <ul className="nav-bar-links">
            {LINKS.map((k) => (
              <li key={k}><a href={HREF[k]}>{t(`nav.links.${k}`)}</a></li>
            ))}
          </ul>
        </nav>

        <div className="nav-bar-tools">
          <LangSwitch />
          <a href={wa} className="btn-conversa" target="_blank" rel="noopener noreferrer">
            {t('nav.cta')}
          </a>
        </div>

        <button
          type="button"
          className={`nav-bar-hamburger ${menuAberto ? 'active' : ''}`}
          onClick={() => setMenuAberto((v) => !v)}
          aria-label={menuAberto ? t('nav.close') : t('nav.open')}
          aria-expanded={menuAberto}
          aria-controls="menu-mobile"
        >
          {menuAberto ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <nav id="menu-mobile" className={`nav-bar-mobile ${menuAberto ? 'open' : ''}`} aria-label={t('nav.mobile')}>
        <ul>
          {LINKS.map((k) => (
            <li key={k}><a href={HREF[k]} onClick={fecharMenu} tabIndex={menuAberto ? 0 : -1}>{t(`nav.links.${k}`)}</a></li>
          ))}
        </ul>
        <a
          href={wa}
          className="btn-pink mobile-cta"
          target="_blank"
          rel="noopener noreferrer"
          onClick={fecharMenu}
          tabIndex={menuAberto ? 0 : -1}
        >
          {t('nav.ctaMobile')}
        </a>
      </nav>
    </header>
  );
};

export default NavBar;
