
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Recherche de l'élément racine dans le DOM.
const rootElement = document.getElementById('root');
if (!rootElement) {
  // Erreur si l'élément racine n'est pas trouvé, car l'application ne peut pas démarrer.
  throw new Error("Could not find root element to mount to");
}

// Création de la racine React pour le rendu de l'application.
const root = ReactDOM.createRoot(rootElement);
// Rendu du composant principal de l'application (App) dans le DOM.
// React.StrictMode est utilisé pour activer des vérifications et des avertissements supplémentaires pour ses descendants.
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
