import { startTransition } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { HydratedRouter } from 'react-router/dom';
import '~/utils/clearLocks';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // The service worker is optional; the app works fine without it.
    });
  });
}

startTransition(() => {
  hydrateRoot(document, <HydratedRouter />);
});
