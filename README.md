# Boîte à outils

Les outils du jeu Bosozoku, en appli installable sur téléphone (PWA) qui marche **sans connexion**.

- Outil disponible : **Générateur de passants** (`passants/`).
- Il faut internet une seule fois, pour installer l'appli (Android : Chrome, menu ⋮, « Ajouter à l'écran d'accueil » ; iPhone : Safari, Partager, « Sur l'écran d'accueil »). Tout est ensuite gardé sur le téléphone.

## Modifier l'appli

1. Modifier ou ajouter les fichiers.
2. Dans `sw.js`, augmenter `VERSION` et ajouter tout nouveau fichier à `FICHIERS`. Sans ça, les téléphones gardent l'ancienne version.
3. Pousser sur `main` : GitHub Pages republie le site, et le téléphone se met à jour la prochaine fois que l'appli est ouverte avec internet.

Pour un nouvel outil : un dossier (par exemple `mon-outil/index.html`), une carte dans la liste de `index.html`, et ses fichiers dans `FICHIERS`.

## Lien avec Mr. Mak

La logique du générateur (`passants/generateur.js`) est une copie de `workspace/2026-12-18_outils/generateur-passants.html` dans le dépôt `bosozoku-notes`. Une modification des listes ou de la consigne doit être faite aux deux endroits.

Ce dépôt est public : n'y mettre ni notes privées, ni clés, ni liens personnels.
