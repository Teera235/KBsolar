import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { LangProvider } from './i18n';
import { trackContactClicks } from './track';

trackContactClicks();

const app = (
  <React.StrictMode>
    <LangProvider>
      <App />
    </LangProvider>
  </React.StrictMode>
);

// Every page arrives as finished Thai HTML (scripts/prerender.js) and the app takes it over as it is.
// For a visitor who chose English it is drawn again, behind the loading screen.
const root = document.getElementById('root');
if (root.hasChildNodes() && !document.documentElement.classList.contains('wait')) ReactDOM.hydrateRoot(root, app);
else ReactDOM.createRoot(root).render(app);
