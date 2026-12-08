import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App.tsx';
import { track } from './analytics.ts';
import { Admin } from './screens/Admin.tsx';
import './index.css';
import { Capacitor } from '@capacitor/core';
import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar, Style } from '@capacitor/status-bar';

// Dentro do app de iPhone: barra de status com texto claro (fundo escuro).
if (Capacitor.isNativePlatform()) {
  StatusBar.setStyle({ style: Style.Dark }).catch(() => {});
  SplashScreen.hide().catch(() => {});
}

const isPanel = !Capacitor.isNativePlatform() && /^\/painel\/?$/.test(location.pathname);
if (!isPanel) track('visit');

createRoot(document.getElementById('root')!).render(<StrictMode>{isPanel ? <Admin /> : <App />}</StrictMode>);
