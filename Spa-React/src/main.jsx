import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Certifique-se de que o index.css existe na pasta src para os estilos globais
import './index.css'; 

// Importa o App que contém as Rotas (Home, Sobre, Frota, etc)
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);