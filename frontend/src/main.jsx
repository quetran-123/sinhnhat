import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import MessiPage from './components/messi/MessiPage';
import BicPage from './components/bic/BicPage';
import './styles.css';
import './messi.css';
import './bic.css';

const pathname = window.location.pathname.toLowerCase();
const isMessiRoute = pathname === '/messi' || pathname.startsWith('/messi/');
const isBicWishesRoute =
  pathname === '/bic-dieuuoc' ||
  pathname.startsWith('/bic-dieuuoc/') ||
  pathname === '/bic-loichuc' ||
  pathname.startsWith('/bic-loichuc/');
const isBicRoute = pathname === '/bic-cuulong' || pathname.startsWith('/bic-cuulong/');

function RootView() {
  if (isMessiRoute) return <MessiPage />;
  if (isBicWishesRoute) return <BicPage wishesOnly />;
  if (isBicRoute) return <BicPage />;
  return <App />;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RootView />
  </StrictMode>
);
