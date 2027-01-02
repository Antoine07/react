# Sources du cours

Les fichiers j1.md à j5.md décrivent les cartes et leurs diapositives. Un titre de niveau 1 contient le nom de fichier, le titre, la pastille et le résumé, séparés par des barres verticales. Chaque titre de niveau 2 ouvre une diapositive. Pour insérer une activité, utilisez uniquement un titre tel que `## @exercice 26`. Les marqueurs `@demo 1` à `@demo 5` insèrent les compteurs définis dans exemples.cjs. Le marqueur `@demo 6` insère la recherche interactive de `search.jsx`. Le marqueur `@demo 7` compare la conservation et la perte d’une saisie dans `student-panel.jsx` (compléments, fiche 6). Le chapitre `regles-hooks` précède `guide-hooks`. La fiche 2 illustre deux états indépendants avec `@demo 19`. Sur la fiche 3, `@demo 17` utilise `hook-order.jsx` pour déclencher volontairement une erreur d’ordre des Hooks. Le générateur prépare la correction en déplaçant le second appel. `hook-preview.jsx` intercepte l’erreur React dans l’aperçu pour afficher l’explication en français. Le marqueur `@demo 8` insère le compteur de reconnexions de `connection.jsx`. Les démonstrations 9 à 13 utilisent respectivement `progress.jsx`, `fields.jsx`, `filter.jsx`, `registration.jsx` et `seats.jsx`. La démonstration 14 (`notes.jsx`) reproduit volontairement une erreur de clé lors du tri des cartes au jour 5. Les identifiants du code sont en anglais et les textes affichés en français.

Les exemples 18 à 22 couvrent le code masqué (`visibility.jsx`), les deux états d’un profil (`profile.jsx`), le nettoyage d’une requête simulée (`groups.jsx`), le panier (`cart.jsx`) et la recherche avec un seul Hook (`basic-search.jsx`). Les démonstrations 23 à 26 sont le menu, les réservations de concert, l’horloge et la conversion de distances. Le chapitre sur la recherche présente la démonstration complète de `search.jsx`.

Le chapitre facultatif [Rendu côté serveur et hydratation](../docs/ssr.html) suit le tableau de bord sécurisé. La [deuxième fiche](../docs/ssr.html#2) compare `createRoot` et `hydrateRoot`. `hydratation.cjs` utilise `renderToString` au moment de la génération. Le bouton « Activer React » appelle `hydrateRoot` dans le navigateur avec le même composant. Le fichier fonctionne hors ligne avec `lib/react19.js`.

Le dernier chapitre React, [Déployer React et Express sur Vercel](../docs/deploiement.html), est généré depuis `deploiement.md`. Ses cinq ateliers utilisent un dépôt GitHub personnel et deux projets Vercel. La commande `python3 supports.py` reconstruit [le complément JWT](../docs/exemples/vercel-jwt.zip) à partir des fichiers de `departs/vercel-jwt/`. Les trois schémas sont statiques.

## Jour 3 · Navigation et JWT

Le jour 3 commence par [TanStack Router](../docs/intro-tanstack-router.html). Les exercices 19 et 20 appliquent les routes dynamiques. Le [mini-blog de voyage](../docs/mini-blog.html) sert de synthèse avant le JWT. Le parcours de navigation et d’authentification utilise cinq projets autonomes dans `departs/`. Après le mini-blog et les deux premiers projets JWT, `jwt-refresh-minimal` introduit le renouvellement avec le proxy Vite. Le complément `jwt-docker-cors` reprend cette application sur deux origines. `python3 supports.py` en génère les archives à partir des seuls fichiers de démonstration. La compilation complète les prépare aussi. Les énoncés 21A à 21E partagent la numérotation des dossiers de travail. Le projet Bearer des activités 22 à 24 reste indépendant.

La [fiche useNavigate](../docs/intro-tanstack-router.html#5) s’accompagne d’une simulation autonome. Si vous modifiez `departs/use-navigate/`, utilisez les dépendances de `sandbox-react` (`npm --prefix ../sandbox-react ci` si nécessaire). Depuis `cours`, lancez `node departs/use-navigate/build.cjs` pour reconstruire le HTML hors ligne, puis `python3 supports.py` pour actualiser son ZIP avec le JSX et les styles.

## Schémas interactifs

Placez un marqueur `@schema props` sur sa propre ligne entre deux lignes vides. Les 13 figures sont définies dans `diagrams.cjs`. Leur mise en page et les interactions sont dans `../docs/assets/diagrams.css` et `../docs/assets/diagrams.js`. Elles simulent les étapes de l’exemple en local. Les démonstrations React du cours permettent ensuite de tester le code lui-même.

## Modifier un énoncé

Modifiez uniquement `../sandbox-react/exercices/NN/README.md`. Le cours et Vite lisent cette même source avec `sandbox-react/src/briefs.js`. La première ligne contient le type, le numéro et le titre. Le paragraphe suivant contient les chemins entre accents graves. Commencez par le résultat à produire. Précisez les limites et donnez un essai observable. Laissez le choix de la démarche à l’étudiant. Les bonus sont facultatifs. Une commande éventuelle se place dans un bloc `bash` en fin de fiche. La carte Installation de la page d’accueil présente la sandbox. Seul le texte de la consigne est repris dans les diapositives. Les chemins et commandes restent dans la sandbox. Les pistes de `indices.md` ne sont pas publiées dans les pages. Les réponses restent dans le dossier privé.

Le fichier `../sandbox-react/src/activities.json` décrit le parcours, le type de travail, le caractère facultatif et les aperçus. Pour régénérer les pages après une modification de texte, lancez `node build.cjs` puis `npm test` depuis `cours` avec Node 24. La génération nécessite le dossier voisin `sandbox-react`. Le HTML généré dans `docs` reste autonome. Régénérez aussi l’archive étudiante avec `npm run pack` depuis `sandbox-react`.

Dans les fichiers qcm, `? ` ouvre une question. Les quatre choix sont séparés par des barres verticales et une étoile marque la bonne réponse. La ligne suivante donne l’explication.

Depuis ce dossier, utiliser Node.js 24, npm et Python 3.

```sh
npm ci
npm --prefix ateliers ci
npm run build
npm test
```

La génération réécrit les pages HTML et les archives dans ../docs. Les styles et le lecteur dans ../docs/assets sont des fichiers maintenus directement. Les versions locales de React 19.3.1, React DOM 19.3.1 (mode développement) et Sucrase 3.35.0 sont conservées dans ../docs/exemples/lib avec leurs licences. Le fichier transformer.js est la source du transformateur JSX assemblé avec esbuild. Le générateur produit aussi runtime-local.js pour les aperçus isolés.

Les démonstrations 15 et 16 sont le chronomètre et le catalogue. Le marqueur `@atelier` indique la vue du projet ateliers, sa hauteur et son titre. Le projet est compilé et copié dans `docs/exemples/ateliers` avec ses licences. Il se teste avec `npm --prefix ateliers test`. Le chapitre facultatif `approfondir.md` complète le récapitulatif des 19 Hooks. Le répertoire `departs` contient les fichiers de départ de Vite et de l’API.

`npm run build` reconstruit `docs/exemples/lib/react19.js` à partir des dépendances des ateliers. Ce fichier commun expose `React` et `ReactDOM` aux démonstrations locales. Le fichier de démarrage en ligne utilise les modules de développement de esm.sh. Babel intervient dans le chapitre JSX. Pensez à aligner les versions des imports de `j1.md` et des projets Vite lors des mises à jour.

Les tests du site utilisent jsdom. Les tests publics fonctionnent sans le matériel du formateur. Pour vérifier aussi la variante de démonstration 10, indiquez le dossier privé des réponses Markdown dans la variable d’environnement `REACT_ANSWERS_DIR` lors de `npm test`.

Les titres des exercices et ateliers suivent une numérotation commune sur les cinq jours, par exemple `Exercice 04 · Afficher deux articles avec le même composant`. Le générateur utilise ces titres pour les cartes et le [sommaire des exercices](../docs/ressources.html#exercices). Le numéro de diapositive reste propre à chaque chapitre.

Les sources `zustand.md`, `tanstack-query.md`, `tanstack-router.md`, `monty-hall.md`, `dashboard-securise.md` et `ssr.md` alimentent la section facultative après J5. Les cinq premiers chapitres comprennent les exercices 35 à 41, dont les ateliers 38A et 38B sur les loaders. Les chapitres sur le routage et le TP Monty Hall utilisent des schémas statiques, mis en forme par `docs/assets/routes.css`. Les exercices utilisent des routes déclarées dans le code JavaScript sans générateur de fichiers. Le dernier contient une démonstration. Les démonstrations `choice` et `booking` et les points de départ `favorites` et `groups` se trouvent dans `ateliers/src`. Pour vérifier leur comportement, lancez également `npm --prefix ateliers test`.

## Après les cinq jours de React

[TypeScript appliqué à React](typescript/README.md) · Journée autonome avec dix chapitres, un QCM et six approfondissements. La sandbox TypeScript est indépendante de la sandbox React.
