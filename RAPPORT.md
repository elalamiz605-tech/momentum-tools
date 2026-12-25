# Momentum Tools — rapport de livraison locale

Aucun déploiement, envoi Git, changement DNS ou ajout de publicité. La configuration de production et l’indexation publique restent à vérifier.

## Périmètre livré

Le site conserve les 27 adresses initiales. Le sitemap génère 54 URL dans trois langues. Chaque langue compte une page d’accueil, sept outils, cinq guides, un index des guides, une présentation, une page de confidentialité, des mentions légales et un contact. Une page 404 trilingue hors sitemap porte le total à 55 pages HTML. Le calcul du temps de parole partage la saisie et les compteurs du texte.

- Le compresseur propose une taille cible, un contrôle de qualité, une comparaison visuelle et une variation de poids. Le convertisseur gère la qualité des formats avec perte. Le redimensionneur conserve les proportions. Les trois acceptent le glisser-déposer et contrôlent les fichiers.
- Les QR statiques proposent texte ou URL, Wi-Fi WPA, courriel, téléphone et vCard, trois tailles PNG, SVG, couleurs contrastées et correction d’erreur.
- Les mots de passe restent locaux avec Web Crypto. Le mode phrase tire indépendamment 18 mots parmi 64 dans chaque langue. Le mode caractères propose le masquage et l’exclusion de caractères ambigus.
- Le compteur ajoute statistiques, lecture et parole réglables. Le convertisseur de casse propose majuscules, minuscules et initiales. Les traitements de textes longs sont temporisés.
- Les cinq guides traitent des formats d’image, du poids des photos, de la conversion WebP vers JPG, des QR durables et des mots de passe uniques. Les pages outils proposent cinq réponses chacune. Les paragraphes explicatifs seuls représentent environ 208 à 302 mots par outil et 427 à 518 mots par guide selon la langue. Les repères de 400 et 600 mots ne sont donc pas atteints partout. Les textes privilégient les exemples propres à la fonction.
- Chaque page de contenu a son titre, sa description, son URL canonique et quatre variantes linguistiques. Les pages ont des cartes sociales par langue. Les guides sont balisés Article et les outils WebApplication. Les liens de navigation et le fil d’Ariane accompagnent les renvois contextuels.
- Les curseurs de longueur et qualité ont un libellé explicite. Le lien d’évitement précède la navigation. Les couleurs, le focus et les messages ont été revus. La CSP exclut désormais les styles en ligne. Seules les ressources versionnées sous /_astro/ bénéficient du cache long.

## Fichiers

| Fonction | Fichiers modifiés ou créés |
|---|---|
| Routes et contenus | `src/data.ts`, `src/content.ts`, `src/pages/[...route].astro`, `src/pages/404.astro` |
| Interaction et présentation | `src/Panel.astro`, `src/client.ts`, `src/style.css`, `src/image-limit.ts`, `src/phrase.ts` |
| Ressources statiques | `public/_headers`, `public/touch.png`, `public/share-en.png`, `public/share-fr.png`, `public/share-es.png` |
| Dépendances et tests | `package.json`, `package-lock.json`, `playwright.config.ts`, `tests/tools.spec.ts` |
| Maintenance | `.github/dependabot.yml`, `.github/workflows/check.yml`, `README.md`, `RAPPORT.md` |

## Vérifications et limites

L’installation npm a réussi. npm audit n’a signalé aucune vulnérabilité connue au moment du contrôle. La compilation Astro du dernier état a contrôlé 13 fichiers sans erreur, avertissement ou indication. Le sitemap et les routes sont validés sur le build statique. Les contrôles automatisés ne garantissent pas la sécurité, l’accessibilité ou les performances de toutes les situations.

Lighthouse mobile local sur le compresseur français donne 99 en performance, 100 en accessibilité, 100 en bonnes pratiques et 100 en SEO. LCP de 0,9 seconde, CLS de 0 et temps de blocage total de 140 ms. Le premier passage sur une version intermédiaire donnait 98 en performance. Les variations sont normales en laboratoire. Aucun INP réel ni résultat de terrain n’a été mesuré. Les résultats d’une page ne s’appliquent pas à tout le site.

Les téléchargements Firefox et WebKit ont été refusés par le réseau de cet environnement avec HTTP 403. Le workflow manuel prévoit les trois moteurs. Il n’a pas été déclenché. Les contrôles sur téléphone physique, avec un lecteur d’écran, à fort zoom et sur des appareils à mémoire limitée restent à faire. Une émulation de largeur ne vérifie pas ces usages.

## Comparatif indicatif sur 100

Ces appréciations reprennent les catégories de l’audit initial. Elles traduisent l’état du dépôt et les limites de validation. Elles ne prédisent ni trafic ni revenus, ni acceptation par Google.

| Catégorie | Avant | Après estimé | Motif principal |
|---|---:|---:|---|
| SEO technique | 85 | 92 | Métadonnées, fil d’Ariane, retour 404 et liens contrôlés localement |
| Sitemap et langues | 96 | 97 | Correspondances contrôlées sur les nouvelles routes |
| Contenu | 47 | 79 | Exemples et guides, textes plus courts que les repères |
| Préparation AdSense | 45 | 62 | Informations éditoriales et intégration documentée, obligations à compléter |
| Performances | 92 | 93 | Mesure locale favorable, données de terrain manquantes |
| Sécurité et confidentialité | 85 | 90 | CSP, contrôle de taille et dépendances, hébergement non vérifié |
| Accessibilité | 74 | 88 | Libellés et contrôles axe, validation humaine à faire |
| Fonctionnement | 89 | 91 | Nouvelles fonctions contrôlées sous Chromium |
| Traductions | 84 | 87 | Trois versions et unités adaptées, relecture native souhaitable |
| Monétisation actuelle | 48 | 48 | Aucune publicité ni revenu vérifié |
| Potentiel organique | 78 | 84 | Guides et renvois ciblés, aucune donnée Search Console |
| Améliorations gratuites | 95 | 95 | Architecture statique sans nouvelle API payante |

## Avant publication

1. Confirmer l’identité et le statut réel de l’éditeur, le pays, les coordonnées professionnelles applicables et une adresse de contact privée. Les champs publics facultatifs sont documentés dans le README. Valider les mentions, droits, durée des journaux, destinataires et transferts avec les conditions réelles d’hébergement.
2. Tester les deux autres moteurs, les téléchargements mobiles, les aides techniques et le fort zoom. Vérifier les règles de la plateforme de publication.
3. Après autorisation, contrôler sur l’hébergeur DNS, HTTPS, CSP, cache, redirections, réponse 404 et absence d’indexation des prévisualisations. Soumettre ensuite le sitemap dans la propriété Search Console vérifiée.
4. Avant toute annonce, contrôler les règles Google en vigueur, mettre à jour la politique de confidentialité, choisir une CMP adaptée, tester le refus et le retrait, renseigner uniquement les identifiants officiels et préserver les pages sensibles. Les étapes figurent dans le README.

## Résultat détaillé des tests avant ajout des mentions légales

Les 12 tests Playwright ont réussi sous Chromium en 1,6 minute. Aucun test ignoré ou en échec sur ce moteur.

| Test | Résultat observé |
|---|---|
| Sitemap et mobile | 51 URL conformes à 360 px, canonical et quatre variantes par page |
| Segmentation | Deux mots et dix caractères pour l’exemple avec accents et emoji |
| Mot de passe | Longueur initiale et sélection numérique vérifiées |
| QR | Lecture du PNG par un décodeur indépendant |
| Compression | Changement de qualité et téléchargement WebP |
| Conversion | Signatures JPEG, PNG et WebP contrôlées |
| Navigation et SEO | Neuf largeurs sur chaque page, titres et descriptions distincts, JSON-LD, liens et 404 |
| Accessibilité | Libellés, premier lien au clavier et contrôles axe WCAG sur onze pages françaises |
| Images | Redimensionnement, taille cible, réinitialisation et entrée illisible |
| Options | Casse, temps de parole, exclusions et modèles QR |
| Confidentialité | CSP simulée sur des parcours dans les trois langues, aucune requête sortante observée dans ces scénarios |
| Cas limites | Presse-papiers refusé, export SVG, personnalisation du QR et rejet d’un en-tête d’image surdimensionnée |
