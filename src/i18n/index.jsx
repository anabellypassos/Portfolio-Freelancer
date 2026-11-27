// Sistema de tradução do site (sem bibliotecas).
// Cada idioma tem seu próprio endereço, o que é o melhor para o Google:
//   /    → português   /en → inglês   /es → espanhol
import React, { createContext, useContext, useEffect, useMemo } from 'react';
import pt from './pt.js';
import en from './en.js';
import es from './es.js';

export const LANGS = {
  pt: { dict: pt, locale: 'pt-BR', path: '/', label: 'PT', name: 'Português' },
  en: { dict: en, locale: 'en', path: '/en', label: 'EN', name: 'English' },
  es: { dict: es, locale: 'es', path: '/es', label: 'ES', name: 'Español' },
};

// Descobre o idioma pelo começo do endereço (/en, /es). Sem prefixo = português.
export function langFromPath(pathname = '/') {
  const first = pathname.split('/')[1];
  return first === 'en' || first === 'es' ? first : 'pt';
}

// Busca "a.b.c" no dicionário; troca {chaves} pelos valores passados
function lookup(dict, key, vars) {
  let value = key.split('.').reduce((obj, k) => (obj == null ? obj : obj[k]), dict);
  if (value == null) value = key.split('.').reduce((obj, k) => (obj == null ? obj : obj[k]), pt);
  if (value == null) {
    if (import.meta.env?.DEV) console.warn(`[i18n] chave sem tradução: ${key}`);
    return key;
  }
  if (typeof value === 'string' && vars) {
    return value.replace(/\{(\w+)\}/g, (_, name) => (vars[name] ?? `{${name}}`));
  }
  return value;
}

const I18nContext = createContext(null);

export function I18nProvider({ lang, children }) {
  const value = useMemo(() => {
    const conf = LANGS[lang] || LANGS.pt;
    return {
      lang,
      locale: conf.locale,
      t: (key, vars) => lookup(conf.dict, key, vars),
    };
  }, [lang]);

  // Mantém o <html lang> certo (o HTML de cada idioma já vem com ele, isto é só garantia)
  useEffect(() => {
    document.documentElement.lang = LANGS[lang]?.locale || 'pt-BR';
  }, [lang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n precisa estar dentro de <I18nProvider>');
  return ctx;
}
