# Électromécanique – outils pour l'atelier

Page d'accueil, simulateurs 3D et app de révision pour les étudiants en électromécanique de systèmes automatisés.

- `index.html` : page d'accueil
- `conduits3d/` : montages de tuyaux, tubes et raccords (avec la cintreuse de tube 3D)
- `emt3d/` : simulateur de cintreuse de conduits EMT
- `raccords/` : app de révision de l'identification des raccords (critères, tube × NPT, galerie 3D, quiz)

Les trois apps sont installables (PWA) et fonctionnent hors ligne après une première ouverture.

## Publier sur GitHub Pages
Settings → Pages → Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.

## Mettre Conduits 3D à jour
Actions → « Mettre à jour Conduits 3D depuis SamEpic3/conduits3d » → Run workflow.

## Mettre EMT 3D à jour
Remplacer `emt3d/index.html` par la nouvelle version, puis changer `VERSION` dans `emt3d/sw.js`
(ex. `emt3d-v17`) pour que les appareils récupèrent la nouvelle version.
Garder dans `<head>` les lignes `manifest`, `icon` et `apple-touch-icon`, et à la fin du `<body>` le script `serviceWorker`.

## Mettre Raccords à jour
Modifier les fichiers de `raccords/`, puis lancer `python3 build_sw.py` dans ce dossier (régénère `sw.js` avec une nouvelle version).
