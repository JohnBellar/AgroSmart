import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css'; // optional, you can leave it empty

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
