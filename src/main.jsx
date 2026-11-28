import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App.jsx';
import { FavoritesProvider } from './context/FavoritesContext.jsx';
import { NotesProvider } from './context/NotesContext.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <HashRouter>
    <FavoritesProvider>
      <NotesProvider>
        <App />
      </NotesProvider>
    </FavoritesProvider>
  </HashRouter>
);