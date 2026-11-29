import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App as AdminApp } from './Admin/App';
import { App as ShopApp } from './Shop/App';

const isAdminPath = (path: string) => path.startsWith('/admin');

const App = isAdminPath(window.location.pathname) ? AdminApp : ShopApp;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
