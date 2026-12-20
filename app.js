// Commun à toutes les pages : installe le mode hors connexion et annonce les mises à jour.
(() => {
  const racine = document.currentScript.src.replace(/app\.js(\?.*)?$/, '');
  const pastille = document.getElementById('connexion');
  const majConnexion = () => { if (pastille) pastille.textContent = navigator.onLine ? 'En ligne' : 'Hors connexion'; };
  addEventListener('online', majConnexion); addEventListener('offline', majConnexion); majConnexion();

  if (!('serviceWorker' in navigator)) return;
  const avaitDeja = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register(racine + 'sw.js', { scope: racine }).catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!avaitDeja) return; // première installation : rien à recharger
    const b = document.createElement('div');
    b.id = 'bandeau'; b.className = 'visible'; b.setAttribute('role', 'status');
    b.innerHTML = '<span>Nouvelle version installée.</span><button type="button">Recharger</button>';
    b.querySelector('button').onclick = () => location.reload();
    document.body.append(b);
  });
})();
