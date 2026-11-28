import React from 'react';
import ReactDOM from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App';
import './index.css';

registerSW({
  immediate: true,
  onOfflineReady() {
    // App shell & assets cached for offline use
  },
});

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
