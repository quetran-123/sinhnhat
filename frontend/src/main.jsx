import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import MessiPage from './components/messi/MessiPage';
import './styles.css';
import './messi.css';

const pathname = window.location.pathname.toLowerCase();
const isMessiRoute = pathname === '/messi' || pathname.startsWith('/messi/');

createRoot(document.getElementById('root')).render(
  <StrictMode>{isMessiRoute ? <MessiPage /> : <App />}</StrictMode>
);
