# BAHA STOR

Fichiers: index.html, vercel.json, api/config.js, logo.png, banner.jpg

## Mise en ligne
1. Upload tous les fichiers (avec le dossier api) sur un repo GitHub.
2. Vercel: Add New > Project > importe le repo > Deploy.

## Activer le tableau de bord (modifications visibles par tous les clients)
1. Vercel > ton projet > Storage > Create Database > Upstash (Redis) > connecte-la au projet.
2. Vercel > Settings > Environment Variables > ajoute ADMIN_PASSWORD (le mot de passe du tableau de bord).
3. Deployments > Redeploy.
4. Sur le site: appuie 3 fois sur le logo > mot de passe > modifie > "Enregistrer et publier".
