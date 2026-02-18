import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
//APP - COMPOPNENTE RAIZ - ONDE VAI FICAR TODA A APLICAÇÃO
//CREATE ROOT - CRIA A RAIZ DA APLICAÇÃO, ONDE VAI SER RENDERIZADA

createRoot(document.getElementById('root')).render(
    <App />
)
