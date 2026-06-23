import React from 'react'
import ReactDOM from 'react-dom/client'
// Para alternar entre as versões, comente/descomente uma das linhas abaixo:
// import App from './App.jsx' // Versão original (com erros)
import App from './App.jsx' // Versão 2 (corrigida)
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
)