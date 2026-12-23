import React from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import { App } from './App'
import { QuoteProvider } from './context/QuoteContext'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HashRouter>
      <QuoteProvider>
        <App />
      </QuoteProvider>
    </HashRouter>
  </React.StrictMode>,
)
