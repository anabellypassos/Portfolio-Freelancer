import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Rotas simples: a página inicial carrega direto; as outras só quando acessadas
const ReviewPage = lazy(() => import('./pages/ReviewPage.jsx'))
const PrivacyPage = lazy(() => import('./pages/PrivacyPage.jsx'))

const path = window.location.pathname.replace(/\/+$/, '') || '/'
const Page = path === '/avaliar' ? ReviewPage : path === '/privacidade' ? PrivacyPage : App

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Suspense fallback={null}>
      <Page />
    </Suspense>
  </StrictMode>,
)
