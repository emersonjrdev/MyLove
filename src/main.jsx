import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { natal } from './data/natal'

document.documentElement.classList.toggle('natal', natal)
try {
  const salvo = localStorage.getItem(natal ? 'meu-amor:tema-natal' : 'meu-amor:tema')
  document.documentElement.classList.toggle('dark', salvo ? salvo === 'escuro' : natal)
} catch {
  /* navegação privada */
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
