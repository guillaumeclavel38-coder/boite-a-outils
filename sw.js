// Mode hors connexion. À chaque changement d'un fichier de l'appli, augmenter VERSION
// et ajouter les nouveaux fichiers à FICHIERS : c'est ce qui déclenche la mise à jour sur le téléphone.
const VERSION = 2;
const CACHE = 'boite-a-outils-v' + VERSION;
const FICHIERS = [
  './', 'index.html', 'style.css', 'app.js', 'manifest.webmanifest',
  'icons/icone-192.png', 'icons/icone-512.png', 'icons/icone-masquable-512.png', 'icons/apple-touch-icon.png',
  'passants/', 'passants/index.html', 'passants/page.js', 'passants/generateur.js', 'passants/reference_passant.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(cles => Promise.all(cles.filter(k => k.startsWith('boite-a-outils-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// D'abord la copie gardée sur le téléphone ; internet seulement pour ce qui n'y est pas.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const garde = await c.match(req, { ignoreSearch: true });
    if (garde) return garde;
    try {
      const rep = await fetch(req);
      if (rep.ok) c.put(req, rep.clone());
      return rep;
    } catch {
      return (req.mode === 'navigate' && await c.match('index.html')) || Response.error();
    }
  }));
});
