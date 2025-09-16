import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import React from 'react' // ← Agregar esta línea si falta
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)