import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import'../node_modules/bootstrap/dist/css/bootstrap.min.css';
import'../node_modules/bootstrap/dist/js/bootstrap.bundle.js';
// import '../node_modules/@fortawesome/fontawesome-free-5.15.4-web/css/all.min.css';

import '@fortawesome/free-brands-svg-icons';
import '@fortawesome/free-regular-svg-icons';
import'@fortawesome/react-fontawesome'; 



import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
  
)
