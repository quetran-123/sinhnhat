import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import MessiPage from './components/messi/MessiPage';
import BicPage from './components/bic/BicPage';
import BicQrPage from './components/bic/BicQrPage';
import BicBackdropPage from './components/bic/BicBackdropPage';
import BicVideoPage from './components/bic/BicVideoPage';
import './styles.css';
import './messi.css';
import './bic.css';

const pathname = window.location.pathname.toLowerCase();
const isMessiRoute = pathname === '/messi' || pathname.startsWith('/messi/');
const isBicQrRoute = pathname === '/bic-qr' || pathname.startsWith('/bic-qr/');
const isBicVideoRoute = pathname === '/bic-video' || pathname.startsWith('/bic-video/');
const isBicBackdropRoute =
  pathname === '/bic-backdrop' ||
  pathname.startsWith('/bic-backdrop/') ||
  pathname === '/bic-manhinh' ||
  pathname.startsWith('/bic-manhinh/');
const isBicWishesRoute =
  pathname === '/bic-dieuuoc' ||
  pathname.startsWith('/bic-dieuuoc/') ||
  pathname === '/bic-loichuc' ||
  pathname.startsWith('/bic-loichuc/');
const isBicRoute = pathname === '/bic-cuulong' || pathname.startsWith('/bic-cuulong/');

function RootView() {
  if (isMessiRoute) return <MessiPage />;
  if (isBicQrRoute) return <BicQrPage />;
  if (isBicVideoRoute) return <BicVideoPage />;
  if (isBicBackdropRoute) return <BicBackdropPage />;
  if (isBicWishesRoute) return <BicPage wishesOnly />;
  if (isBicRoute) return <BicPage />;
  return <App />;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RootView />
  </StrictMode>
);
