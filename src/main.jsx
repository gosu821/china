import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import PwaUpdate from './components/PwaUpdate';
import { keepStorage } from './lib/keepStorage';
import './index.css';

keepStorage();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <PwaUpdate />
  </React.StrictMode>
);
