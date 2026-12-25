# Momentum Tools

Suite statique Astro, TypeScript et Tailwind CSS pour https://tools.momentum-habits.com. Anglais à la racine, français sous `/fr/`, espagnol sous `/es/`.

## Développement

Node.js 24 et npm, depuis la racine du dépôt.

```sh
npm ci
npm run dev
```

Aucune clé, base de données ou API externe requise. Utiliser un navigateur récent avec Canvas, Web Crypto et Intl.Segmenter. La copie nécessite HTTPS ou localhost.

## Validation

```sh
npm run build
npx playwright install chromium
npm test
npm run preview
```

Playwright démarre son propre serveur sur le port 4332 et utilise le dernier build. Si /usr/bin/chromium existe, son installation via Playwright est facultative. Les tests contrôlent le rendu mobile des 27 pages, les liens SEO et les cinq outils.

## Cloudflare Pages

1. Après validation de la PR, connecter uniquement ce dépôt à Pages et choisir main comme branche de production.
2. Garder la racine du dépôt, choisir Node 24 (NODE_VERSION=24), la commande `npm run build` et le dossier de sortie `dist`. Laisser installer les dépendances de développement. Aucun Worker ni secret nécessaire.
3. Vérifier sur l’aperçu Pages les cinq outils, les trois langues, /robots.txt, /sitemap.xml et les en-têtes HTTP définis par public/_headers. Le serveur local Astro ne simule pas ces en-têtes.
4. Avant mise en ligne, faire valider les mentions légales, les coordonnées du responsable et les pratiques de l’hébergeur. Le contact actuel utilise les tickets publics GitHub. Les URL canoniques ciblent le domaine prévu. Toute association de domaine ou modification DNS reste une opération séparée.

## Maintenance

Les routes et textes principaux sont dans src/data.ts, la page partagée dans src/pages et les traitements dans src/client.ts. Ajouter les traductions et tests correspondants à chaque nouvel outil. Le sitemap reprend automatiquement les routes déclarées.

Images fixes uniquement, 25 Mo et 32 mégapixels maximum. Réencodage Canvas sans garantie de réduction, PNG vers WebP pour la compression. Aucun fichier envoyé au serveur.

L’emplacement masqué `[data-ad-slot="after-tool"]` est réservé à une éventuelle intégration AdSense. Aucun script publicitaire ou traceur actif. Avant activation, prévoir la gestion du consentement, mettre à jour la politique de confidentialité, réserver la hauteur du bloc et revoir la CSP avec les seules origines nécessaires.
