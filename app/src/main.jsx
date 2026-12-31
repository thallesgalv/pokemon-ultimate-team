import './migrate.js'; // antes das telas: elas leem o save ao carregar
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './global.css';
import './effects.js'; // aplica os efeitos desligados antes de desenhar
import './scrollbars.js';
import './awake.js'; // tela sempre ligada
import { preloadImages } from './preload.js';

createRoot(document.getElementById('root')).render(<App />);

preloadImages();
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js'));
}
