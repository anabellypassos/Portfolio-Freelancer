import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { whatsappLink } from '../../config/site';
import './nav-bar.css';

const links = [
  { href: '#inicio', label: 'Início' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#portfolio', label: 'Portfólio' },
  { href: '#process', label: 'Processo' },
  { href: '#about', label: 'Sobre mim' },
  { href: '#avaliacoes', label: 'Avaliações' },
  { href: '#contato', label: 'Contato' },
];

const NavBar = () => {
  const [menuAberto, setMenuAberto] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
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
        <a href="#inicio" className="nav-bar-logo" aria-label="Anabelly Passos, voltar ao início">
          <div className="logo-icon">AP</div>
          <div className="logo-text">
            <span className="brand-name">ANABELLY PASSOS</span>
            <span className="brand-sub">SITES | SISTEMAS | UI · UX</span>
          </div>
        </a>

        <nav className="nav-bar-desktop" aria-label="Menu principal">
          <ul className="nav-bar-links">
            {links.map((l) => (
              <li key={l.href}><a href={l.href}>{l.label}</a></li>
            ))}
          </ul>
        </nav>

        <div className="nav-bar-cta">
          <a href={whatsappLink()} className="btn-conversa" target="_blank" rel="noopener noreferrer">
            Vamos conversar <MessageCircle size={18} aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className={`nav-bar-hamburger ${menuAberto ? 'active' : ''}`}
          onClick={() => setMenuAberto((v) => !v)}
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuAberto}
          aria-controls="menu-mobile"
        >
          {menuAberto ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      <nav id="menu-mobile" className={`nav-bar-mobile ${menuAberto ? 'open' : ''}`} aria-label="Menu do celular">
        <ul>
          {links.map((l) => (
            <li key={l.href}><a href={l.href} onClick={fecharMenu} tabIndex={menuAberto ? 0 : -1}>{l.label}</a></li>
          ))}
          <li className="mobile-cta">
            <a
              href={whatsappLink()}
              className="btn-conversa"
              target="_blank"
              rel="noopener noreferrer"
              onClick={fecharMenu}
              tabIndex={menuAberto ? 0 : -1}
            >
              Vamos conversar <MessageCircle size={18} aria-hidden="true" />
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default NavBar;
