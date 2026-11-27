import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import './pages.css';

// Moldura das páginas internas (/avaliar e /privacidade)
const PageShell = ({ title, noindex = false, children }) => {
  useEffect(() => {
    document.title = title;
    let meta;
    if (noindex) {
      meta = document.createElement('meta');
      meta.name = 'robots';
      meta.content = 'noindex, follow';
      document.head.appendChild(meta);
    }
    const canonical = document.querySelector('link[rel="canonical"]');
    const previous = canonical?.getAttribute('href');
    canonical?.setAttribute('href', `https://www.anabellypassos.com.br${window.location.pathname}`);
    return () => {
      meta?.remove();
      if (previous) canonical?.setAttribute('href', previous);
    };
  }, [title, noindex]);

  return (
    <div className="page-shell">
      <header className="page-header">
        <a href="/" className="page-logo" aria-label="Anabelly Passos, página inicial">
          <span className="logo-mark" aria-hidden="true">AP</span>
          <span className="logo-words">
            <strong>Anabelly Passos</strong>
            <small>Sites, sistemas e UI/UX</small>
          </span>
        </a>
        <a href="/" className="page-back">
          <ArrowLeft size={16} aria-hidden="true" /> Voltar ao site
        </a>
      </header>
      <main className="page-main">{children}</main>
      <footer className="page-footer">
        © {new Date().getFullYear()} Anabelly Passos. <a href="/privacidade">Privacidade</a>
      </footer>
    </div>
  );
};

export default PageShell;
