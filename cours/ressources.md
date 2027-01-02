## Les cinq compteurs et les schémas interactifs
Téléchargez et **décompressez** [l’archive des compteurs](exemples/compteurs.zip). Gardez le dossier `lib` à côté des pages HTML. Ouvrez-les par double-clic dans un navigateur et comparez leur code avec un éditeur.

| Étape | Exemple autonome | Point à observer |
|---|---|---|
| 1 | [DOM](exemples/01.html) | Les écritures dans la page |
| 2 | [createElement](exemples/02.html) | La description des éléments |
| 3 | [JSX](exemples/03.html) | Le même arbre en balises |
| 4 | [Composants](exemples/04.html) | Deux vues partagent la valeur |
| 5 | [État](exemples/05.html) | Chaque instance garde sa mémoire |

Les exemples locaux utilisent React et React DOM 19.3.1 en mode développement. Sucrase transforme le JSX à partir de l’exemple 03. [Licences des bibliothèques](exemples/lib/LICENCES.txt)

### Exemples à manipuler

[Menu du restaurant](composants.html#4) · [Billetterie](etat.html#8) · [Chronomètre et horloge](guide-hooks.html#9) · [Conversion de distances](formulaires.html#1) · [Articles d’un blog](api.html#4)

[Règles des Hooks](regles-hooks.html) · [Les Hooks en pratique](guide-hooks.html) · [Créer useCounter](guide-hooks.html#3) · [Démo de recherche autonome](exemples/recherche.html)

### Schémas à manipuler

- [DOM](dom.html#2) · [JSX](jsx.html#1) · [Les deux arbres](composants.html#1) · [Les props](dashboard.html#1)
- [État local](etat.html#2) · [Du clic au rendu](etat.html#4) · [Référence](guide-hooks.html#6) · [Effet](guide-hooks.html#9) · [Mémorisation](guide-hooks.html#11)
- [Contexte](contexte.html#1) · [Clés de liste](qualite.html#1) · [Zustand](zustand.html#2) · [TanStack Query](tanstack-query.html#3)

## Fichiers pour la pratique
- [Compteur prêt pour Vite](exemples/depart.zip) · Départ de l’atelier J1.
- [Articles du blog](exemples/posts.json) · [Étudiants du tableau de bord](exemples/eleves.json) · Données publiques pour les exemples du jour 3.
- [Ateliers des jours 2 et 4 et approfondissements](exemples/ateliers.zip) · Dossier séparé. Lancez `npm ci` puis `npm run dev`. [Ouvrir les démonstrations](exemples/ateliers/index.html) · [Licences](exemples/ateliers/licences.md).
- [API du projet de la promotion](exemples/api.zip) · [Installer le service avec jeton Bearer](jeton-bearer.html#2).

### Jour 3 · Navigation et authentification

[useNavigate · Supprimer un produit](intro-tanstack-router.html#5) · [Essayer la simulation](exemples/use-navigate.html) · [Télécharger la version hors ligne et le JSX](exemples/use-navigate.zip)

| Chapitre | Projet autonome | Adresse |
|---|---|---|
| [Découvrir TanStack Router](intro-tanstack-router.html) · [Exercice 21A](mini-blog.html#2) | [Mini-blog](exemples/mini-blog.zip) | `localhost:5175` |
| [2 · Comprendre le JWT sans routeur](jwt.html) | [JWT minimal](exemples/jwt-minimal.zip) | `localhost:5174` |
| [3 · JWT et TanStack Router](jwt-tanstack-router.html) | [Tableau de bord minimal](exemples/jwt-tanstack-minimal.zip) | `localhost:5174` |
| [4 · Renouveler le JWT](jwt-refresh.html) | [Refresh token](exemples/jwt-refresh-minimal.zip) | `localhost:5174` |
| [Complément · Cookies et CORS](jwt-cors.html) | [Docker et CORS](exemples/jwt-docker-cors.zip) | `localhost:8080` |

Pour les quatre premiers projets, lancez `npm ci` puis `npm run dev` dans le dossier décompressé avec Node 24. Les projets JWT sous Vite partagent les ports 5174 et 3001. Arrêtez le projet en cours avant de lancer le suivant.

Pour le complément CORS, suivez le README de l’archive Docker. React utilise le port 8080 et l’API le port 8081.

[Choisir un Hook et consulter les autres Hooks](guide-hooks.html#14) · [Démonstrations complémentaires](approfondir.html) · [Exercices et ateliers par numéro](ressources.html#exercices)

### Exercices supplémentaires sur les Hooks personnalisés

[26 · Filtrer deux étagères avec useSearch](patterns.html#3) · [26A · Annuler une recherche avec useCities et AbortController](patterns.html#5)

### Après les cinq jours · Approfondissements facultatifs

- [Zustand · exercice 35](zustand.html) pour retrouver ses favoris dans une autre vue.
- [TanStack Query · exercice 36](tanstack-query.html) pour relire les scores du groupe modifié.
- [TanStack Router · exercices 37 et 38](tanstack-router.html) pour filtrer un catalogue et partager la recherche.
- [38A · À la recherche des nombres amis](tanstack-router.html#11) pour calculer un résultat dans un `loader`, puis interroger Express.
- [38B · Le paradoxe de Monty Hall](monty-hall.html) pour distinguer l’état du jeu et les résultats d’une simulation.
- [Tableau de bord sécurisé · exercices 39 à 41](dashboard-securise.html) pour gérer la session, les droits et les données privées.
- [Rendu côté serveur et hydratation](ssr.html) pour [tester le compteur avant et après hydratation](ssr.html#2).
- [Déployer React et Express sur Vercel](deploiement.html) · [Publier React](deploiement.html#2) · [Mettre à jour le site](deploiement.html#5) · [Tester une route directe](deploiement.html#6) · [Déployer Express](deploiement.html#8) · [Configurer le JWT](deploiement.html#11). Les [fichiers de connexion](exemples/vercel-jwt.zip) complètent le dernier atelier.

## Questions de révision
Répondez de mémoire en dessinant le trajet d’une validation, puis confrontez votre réponse aux bilans.

1. Pourquoi le compteur natif peut-il afficher une valeur périmée ?
2. Que devient une balise JSX avant son exécution ?
3. Qu’est-ce qui distingue un état d’une valeur calculée ?
4. Quand une action doit-elle rester dans un gestionnaire ?
5. Comment éviter une réponse réseau devenue obsolète ?
6. Pourquoi une route privée ne suffit-elle pas à protéger la liste ?
7. Quel module contrôle les erreurs HTTP ?
8. Comment prouver qu’un filtre ne modifie pas une progression ?

[QCM J1](qcm-1.html) · [QCM J2](qcm-2.html) · [QCM J3](qcm-3.html) · [QCM J4](qcm-4.html) · [QCM J5](qcm-5.html)

## Références pour approfondir
Pour découvrir une notion, commencez par [Apprendre React](https://fr.react.dev/learn). Pour vérifier un paramètre ou une valeur de retour, ouvrez la [référence de React en français](https://fr.react.dev/reference/react).

- [Composants et props](https://fr.react.dev/learn/passing-props-to-a-component) · [État](https://fr.react.dev/learn/state-a-components-memory) · [Rendu](https://fr.react.dev/learn/render-and-commit)
- [useState](https://fr.react.dev/reference/react/useState) · [useRef](https://fr.react.dev/reference/react/useRef) · [useEffect](https://fr.react.dev/reference/react/useEffect) · [useMemo](https://fr.react.dev/reference/react/useMemo)
- [useContext](https://fr.react.dev/reference/react/useContext) · [useReducer](https://fr.react.dev/reference/react/useReducer) · [useCallback](https://fr.react.dev/reference/react/useCallback)

### Autres outils

- [Zustand · créer un store](https://zustand.docs.pmnd.rs/reference/apis/create)
- [Zod](https://zod.dev/basics), [React Hook Form](https://react-hook-form.com/get-started) et [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults)
- [Vite, guide de démarrage](https://vite.dev/guide/) et [TanStack Router, navigation](https://tanstack.com/router/latest/docs/framework/react/guide/navigation)
- [TanStack Router, routes en JavaScript](https://tanstack.com/router/latest/docs/framework/react/routing/code-based-routing) et [accès aux routes privées](https://tanstack.com/router/latest/docs/framework/react/guide/authenticated-routes)
- [RFC 8725, validation des JWT](https://www.rfc-editor.org/rfc/rfc8725.html) et [OWASP, sécurité des services REST](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html)
- [Vitest, environnements](https://vitest.dev/guide/environment.html) et [Testing Library, interactions](https://testing-library.com/docs/user-event/intro/)

**À retenir** — Une même donnée alimente plusieurs vues. Cherchez d’abord qui la possède, puis ce qui peut la modifier et comment en vérifier le résultat.
