# Momentum Tools

Site statique Astro, TypeScript et Tailwind pour https://tools.momentum-habits.com. Les dix outils fonctionnent dans le navigateur. Les quinze guides, les outils, l’index des guides et les pages institutionnelles existent en anglais à la racine, en français sous `/fr/` et en espagnol sous `/es/`. Le temps de parole fait partie du compteur. La page 404 est commune aux trois langues.

## Développement

Depuis la racine du dépôt, utiliser Node.js 24 et npm. Sur une machine dont le dossier personnel est en lecture seule, exporter au préalable `npm_config_cache=/tmp/momentum-npm` et `ASTRO_TELEMETRY_DISABLED=1`.

```sh
npm ci
npm run dev -- dev --host 127.0.0.1 --port 4321
```

Le script dev invoque Astro. Le sous-ordre dev est nécessaire avec cette version. Pour arrêter le processus lancé en arrière-plan, utiliser `npm run dev -- dev stop`. Aucune clé, API distante ou base de données requise. Utiliser un navigateur récent avec Canvas, Web Crypto et Intl.Segmenter. La copie nécessite HTTPS ou localhost et dépend des permissions.

## Vérification

```sh
npm audit
npm run build
npm test
npm run preview -- --ignore-lock --host 127.0.0.1 --port 4325
```

La compilation vérifie les types avant de produire `dist`. Playwright démarre son serveur sur le port 4332 et teste le dernier build. Si /usr/bin/chromium manque, installer Chromium avec `npx playwright install chromium`. Pour les trois moteurs, installer `npx playwright install chromium firefox webkit` puis lancer `ALL_BROWSERS=1 npm test`. La tâche manuelle Static checks de GitHub Actions utilise cette variante. Vérifier les quotas avant exécution. Dependabot propose des mises à jour une fois sa configuration active sur la branche par défaut.

Les tests vérifient les URL du sitemap, canonical, hreflang, titres, descriptions, JSON-LD, liens internes, 404, neuf largeurs de 320 à 1920 px, exemples de calcul, lecture QR, téléchargements binaires, traitement local, libellés, clavier et règles axe sur un échantillon. Relire les traductions sur appareil réel. Tester manuellement avec VoiceOver ou NVDA, à 200 % et 400 %, avec un mobile peu puissant et un presse-papiers verrouillé. La simulation de largeur et les tests axe ne certifient pas la conformité WCAG.

## Organisation

- `src/data.ts` regroupe langues, chemins, titres, descriptions, identifiants des outils et renvois.
- `src/content.ts` fournit les paragraphes localisés. Chaque ligne contient trois versions dans l’ordre EN, FR, ES. Chaque version contient une paire formée du titre et du corps. Les questions des outils sont affichées dans des volets dépliables.
- `src/pages/[...route].astro` compose navigation, SEO, articles, guides, cartes et pied de page. `src/pages/sitemap.xml.ts` décline les routes automatiquement. La page `src/pages/404.astro` reste hors sitemap.
- `src/Panel.astro` et `src/client.ts` définissent les contrôles et les traitements. Les limites d’image et les mots des phrases de passe ont des modules séparés. Les styles communs résident dans `src/style.css`.

Pour ajouter un outil ou un guide, ajouter une ligne à la fin de additions sans réordonner les routes. Ajouter son index à toolIds ou guides et ses liens à related. Rédiger les traductions de contenu. Pour un outil, ajouter son icône dans le même ordre, son interface, son traitement local et ses tests. Pour modifier une traduction, mettre à jour le champ de la langue concernée et contrôler la page correspondante ainsi que ses balises. Pour une quatrième langue, adapter aussi les triplets, les chemins, le sélecteur, les mots, les images de partage et la logique de x-default. Recompiler et tester avant livraison.

## Limites et vie privée

Les images fixes JPEG, PNG et WebP sont limitées à 25 millions d’octets, 32 millions de pixels et 32767 pixels par côté après décodage. La limite utile peut être inférieure sur mobile. Une lecture initiale des en-têtes courants précède le contrôle de l’image décodée. Le navigateur réencode une image fixe, avec fond blanc pour JPEG. Le compresseur exporte les PNG en WebP. La recherche d’une taille cible est approximative et peut échouer. Vérifier la lisibilité et les métadonnées avant diffusion. Le QR Wi-Fi contient les identifiants en clair. Ne jamais journaliser les saisies, y compris dans les tests, les rapports d’erreur et les outils de mesure.

## Avant toute publication

1. Vérifier les coordonnées réelles de l’éditeur. Les variables de compilation facultatives `PUBLIC_CONTACT_EMAIL` et `PUBLIC_PUBLISHER` apparaissent publiquement sur les pages institutionnelles. Ne jamais y mettre de secret. Une adresse de contact est définie par défaut dans le modèle de page. Les tickets GitHub restent publics. Vérifier que les tickets sont accessibles.
2. Confirmer l’identité, le pays, la forme juridique, les mentions et coordonnées exigibles, le responsable de publication, l’hébergeur et le canal privé pour les droits. Documenter les données de connexion réellement conservées, les finalités, bases légales, destinataires, durées et transferts applicables. Faire adapter les pages aux obligations réelles avant ouverture. Ne jamais publier de modèle avec champs fictifs.
3. Seulement après accord, connecter le dépôt à Cloudflare Pages, branche main, racine du dépôt, Node 24, commande `npm run build`, sortie `dist`, dépendances de développement incluses. Aucun Worker requis. Valider une prévisualisation privée avant la production. Vérifier que les prévisualisations ne sont pas indexables.
4. Après autorisation distincte pour le domaine, associer tools.momentum-habits.com dans Pages. Contrôler DNS, certificat, redirection HTTPS et en-têtes de `public/_headers`. Vérifier une vraie réponse 404 pour une URL inconnue et la cohérence des barres finales. Activer HSTS seulement après vérification de tous les hôtes concernés. Ne pas appliquer includeSubDomains ni preload à l’aveugle.
5. Dans Search Console, confirmer la propriété, vérifier la balise déjà présente sur la racine et soumettre `https://tools.momentum-habits.com/sitemap.xml`. Inspecter accueil, outil et guide dans chaque langue. Contrôler les canonical retenues et les exclusions. Tester PageSpeed Insights mobile et ordinateur. Comparer les mesures de laboratoire aux données réelles disponibles au 75e percentile, notamment LCP, INP et CLS.

## Publicité désactivée

Aucune publicité active. GA4 fonctionne sur consentement explicite. `PUBLIC_AD_LAYOUT=true` affiche uniquement une zone de démonstration de 280 px à la fin des cinq guides principaux. Laisser cette variable absente en production. La prévisualisation locale Astro ne reproduit pas automatiquement les en-têtes Cloudflare.

Après accord et vérification de l’éligibilité, configurer dans AdSense le site et le mode de vérification officiel. Vérifier les règles Google en vigueur et choisir une CMP certifiée pour les régions concernées. Décrire les partenaires, les finalités et les choix dans la politique de confidentialité. Prévoir refus, retrait et réouverture des préférences. Tester les parcours avant chargement publicitaire. Conserver les pages de saisie sensible sans scripts tiers et privilégier les guides. Ne jamais envoyer de saisies aux partenaires.

Créer uniquement après réception de la ligne officielle un fichier public/ads.txt avec les données exactes du compte. Vérifier sa réponse en texte brut à la racine. Examiner en environnement de test les origines strictement nécessaires pour script-src, connect-src, frame-src, img-src et style-src. Appliquer une politique spécifique aux pages concernées, sans désactiver la CSP globale. Vérifier les requêtes réseau, le consentement, les décalages de page et la séparation entre commandes et annonces. Ne jamais simuler de clic publicitaire.

## Mentions légales et partenariats

Les pages /legal/, /fr/legal/ et /es/legal/ indiquent le pays de gestion du projet. Avant ouverture commerciale, confirmer les obligations applicables en Espagne. PUBLIC_PUBLISHER remplace le nom public par défaut de ZIAD EL ALAMI. Avant monétisation, renseigner dans Cloudflare PUBLIC_BUSINESS_ADDRESS, PUBLIC_BUSINESS_NIF et, si applicable, PUBLIC_BUSINESS_REGISTRY. Ces données deviennent publiques dès la compilation. Vérifier également les bases légales et les durées de conservation des courriels et journaux.

Le lien de partenariat de chaque page Contact ouvre la messagerie avec un objet localisé. Il ne valide aucun contrat et n’envoie rien automatiquement.

## Mesure GA4

Le composant Consent.astro charge analytics.ts sur les pages statiques. Le refus et l’accord expirent après 180 jours. Le bouton au-dessus du pied de page permet le retrait. Le mode basique ne charge Google qu’après accord. Les trois autorisations publicitaires restent refusées. La balise est chargée dans la page principale après accord. Le retrait active ga-disable, révoque le consentement et efface les cookies GA. Sur une prévisualisation Cloudflare du projet, ajouter ?ga_debug=1 pour tester DebugView. Ce paramètre est exclu du chemin envoyé à GA4.

La configuration GA4 déclenche automatiquement une seule page_view par document consenti, sans envoi manuel. Un rechargement crée un nouveau document. Le code envoie un tool_use à la première interaction prise en charge par document (saisie, sélection de fichier, génération, copie ou téléchargement). Ce dernier indique un usage, sans garantir le succès du traitement. Seuls le chemin statique et le nom technique de l’outil décrivent le contenu. La 404 utilise /404/.

Avant publication, désactiver la mesure améliorée, les données fournies par les utilisateurs et Google Signals dans la propriété G-YDRHS356JV. Vérifier les destinations connectées, la durée de conservation, les transferts et les coordonnées du responsable dans la notice. Déclarer tool_id comme dimension personnalisée d’événement. Vérifier avec la vraie balise et des données fictives les requêtes collect, les champs dl, dr, dt et les événements dans DebugView en environnement de recette. Tester aussi le retrait et les en-têtes réellement servis. Les tests Playwright simulent le script Google et contrôlent les commandes en amont.

## Notifications IndexNow

Le workflow IndexNow s’exécute après un push sur main et attend le succès de Cloudflare Pages pour le commit concerné. Le lancement manuel dans Actions est limité à main. Aucun envoi depuis une PR, le navigateur ou un domaine de préproduction.

Le job manifest compile le commit avec un accès en lecture seule et calcule une empreinte de la liste triée des URL. Le job notify exige la même liste en production. En cas de décalage, il retente la lecture toutes les 10 secondes pendant deux minutes au maximum hors délais réseau. Si le décalage persiste, il bloque le POST et préserve la note. Attendre la propagation et relancer sur main après vérification.

Le workflow vérifie le [fichier public de clé](https://tools.momentum-habits.com/997e952cf4e247628a54528d5ed2631c.txt), puis consulte le [sitemap officiel](https://tools.momentum-habits.com/sitemap.xml) et ses pages. Il envoie les différences à https://api.indexnow.org/indexnow. Seuls le domaine, la clé publique, son URL et les URL canoniques figurent dans la requête. Aucun contenu des outils ni donnée GA4.

Une note Git sous `refs/notes/indexnow`, associée au fichier de clé, conserve les empreintes des pages acceptées. Elle nécessite la permission Actions `contents: write` et ne modifie aucune branche. Les exécutions suivantes comparent les pages HTML en ignorant les noms versionnés de scripts et de styles. Une page retirée du sitemap doit répondre 404 ou 410. Une redirection ou une page encore accessible bloque le lot pour examen.

Dans Actions → IndexNow, vérifier les nombres d’ajouts, modifications et suppressions. HTTP 200 indique une réception réussie, HTTP 202 une réception en attente de vérification de la clé. Aucun des deux ne garantit l’indexation. Aucun POST si le lot est vide. En cas de 400, 403 ou 422, vérifier le format, la clé et le domaine. Les erreurs temporaires et 429 entraînent des tentatives limitées. Si la réponse au POST est perdue ou si la note ne peut être enregistrée après acceptation, vérifier les journaux avant de relancer pour limiter les doublons. Si la note est absente, la soumission est bloquée. Restaurer la dernière note acceptée avant toute relance.

Après `npm run build`, lancer `python3 -m unittest discover -s tests -p test_indexnow.py` pour les simulations hors ligne. La commande `python3 scripts/indexnow.py` consulte la production sans soumettre ni écrire d’état.

Avant activation, confirmer la propriété du compte AdSense du domaine principal. Vérifier les durées GA4 et les garanties de transfert des prestataires. Intégrer une CMP certifiée Google compatible TCF pour les régions concernées et tester séparément chaque finalité. Un accord statistique ne vaut jamais accord publicitaire. Pour toute affiliation, indiquer la commission potentielle avant le lien et utiliser `rel="sponsored"`.

### Préparation du message européen de Google

Le module src/ad-privacy.ts coordonne les interfaces si une CMP est déjà présente.
Il ne charge aucun fournisseur. La publicité reste refusée dans Consent Mode.
Sans CMP, le parcours Analytics reste identique. Pour éviter deux invitations,
le futur chargeur devra installer le relais TCF avant le démarrage du module
Analytics. Quand la CMP s’applique, le visiteur peut toujours choisir Analytics
séparément depuis les réglages du pied de page, une fois le dialogue Google fermé.
Le bouton publicitaire utilise googlefc.showRevocationMessage quand disponible.

Avant de publier le brouillon, tester le vrai message sur un environnement autorisé
avec un seul gestionnaire des signaux publicitaires. Ne pas déléguer analytics_storage
à la CMP. Les mises à jour GA4 imposent encore les trois refus publicitaires et
devront être adaptées avant la diffusion. Contrôler le refus, le retrait, la réouverture,
la liste des partenaires et les requêtes en anglais, français et espagnol.
Ne pas élargir la CSP avant de connaître les origines requises. Les tests de
tests/ad-privacy.spec.ts simulent les interfaces TCF et Google, sans accès AdSense.

### Essai isolé de la balise de confidentialité

La compilation normale n’inclut aucun chargeur Google de publicité ou de
messagerie. Le test Playwright cmp-preview intercepte la requête de messagerie
et simule le dialogue et une panne réseau, sans joindre Google.

Après vérification de la balise Privacy & messaging fournie par Google pour
ce compte, exécuter npm run build puis définir CMP_PREVIEW_TAG avec la valeur
exacte de son attribut src et lancer node scripts/cmp-preview.mjs. Le script
refuse les autres domaines, balises AdSense, comptes et paramètres inconnus.
Si Google fournit un autre format, vérifier la documentation avant toute adaptation.

Le dossier distinct cmp-preview contient trois copies du guide qr-print-test
(anglais, français, espagnol) et les ressources statiques. Il est réservé à
un hébergement de test autorisé et protégé, compatible avec les règles _headers.
Ne pas remplacer dist. Les autres pages ne font pas partie de cette exportation.
Quand cet aperçu est servi avec une balise réelle, son ouverture contacte Google.
La CSP proposée autorise uniquement fundingchoicesmessages.google.com en plus
des origines existantes. Relever les erreurs du navigateur avant tout ajout.
Le message publié doit cibler le domaine de test pour vérifier réellement le
dialogue, les traductions, le refus et le retrait. Ne pas activer les annonces.
