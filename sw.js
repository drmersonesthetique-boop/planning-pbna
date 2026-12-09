// Service worker minimal : permet l'installation sur l'écran d'accueil (aucune donnée mise en cache).
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => self.clients.claim());
self.addEventListener('fetch', () => {});
