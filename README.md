# BAHA STOR

Fichiers : index.html, vercel.json, api/config.js, api/orders.js, api/auth.js, supabase.sql, logo.png, banner.jpg

## Mise en ligne
1. Mets tous les fichiers (avec le dossier api) dans un repo GitHub.
2. Vercel : Add New > Project > importe le repo > Deploy.

## Brancher Supabase (le tableau de bord modifie la boutique pour tous les clients)
1. supabase.com > New project.
2. SQL Editor > colle le contenu de supabase.sql > Run.
3. Project Settings > API : copie "Project URL" et la clé secrète (service_role / secret).
4. Vercel > Settings > Environment Variables, ajoute :
   - SUPABASE_URL  = Project URL
   - SUPABASE_SERVICE_ROLE_KEY = la clé secrète
   - ADMIN_PASSWORD = le mot de passe du tableau de bord
5. Deployments > Redeploy.
6. Sur le site : 3 appuis sur le logo > mot de passe > modifie > "Enregistrer et publier".

Ne mets JAMAIS la clé secrète dans index.html ni sur GitHub : seulement dans Vercel.

## Commandes
Exécute aussi la partie "orders" de supabase.sql. Chaque commande envoyée est enregistrée, et visible dans le tableau de bord > Commandes.

## Mot de passe
Le tableau de bord > "كلمة السر" change le mot de passe (stocké chiffré dans Supabase). Si tu l'oublies : Supabase > Table Editor > store_config > supprime la ligne id=2, puis ADMIN_PASSWORD (Vercel) redevient le mot de passe.
