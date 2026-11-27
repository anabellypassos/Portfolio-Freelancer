import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { I18nProvider, langFromPath } from './i18n/index.jsx'

// Rotas simples: a página inicial carrega direto; as outras só quando acessadas
const ReviewPage = lazy(() => import('./pages/ReviewPage.jsx'))
const PrivacyPage = lazy(() => import('./pages/PrivacyPage.jsx'))

const path = window.location.pathname.replace(/\/+$/, '') || '/'
// Página inicial em 3 idiomas: "/", "/en" e "/es". As páginas internas continuam em português.
const lang = langFromPath(path)
const Page = path === '/avaliar' ? ReviewPage : path === '/privacidade' ? PrivacyPage : App

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <I18nProvider lang={lang}>
      <Suspense fallback={null}>
        <Page />
      </Suspense>
    </I18nProvider>
  </StrictMode>,
)
