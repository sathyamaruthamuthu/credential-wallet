import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CredentialsProvider } from './context/CredentialsContext';
import './index.css'
import App from './App.tsx'

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/serviceworker.js');
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CredentialsProvider>
      <App />
    </CredentialsProvider>
  </StrictMode>,
)
