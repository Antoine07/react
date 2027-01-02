# Sandbox React · 5 jours, 47 activités et 9 exercices d’approfondissement

Le dossier `sandbox-react` contient tout le nécessaire pour travailler indépendamment du support de cours. La sandbox est réservée aux exercices. Les consignes sont en français. Le code utilise des noms de variables et de fonctions en anglais.

## Démarrer avec Docker Compose

Installez et démarrez Docker Desktop ou Docker Engine avec Docker Compose v2 ou ultérieur. Une connexion Internet est nécessaire pour télécharger l’image Node et les dépendances lors de la première construction. Vous pouvez laisser Node et npm dans le conteneur.

1. Décompressez l’archive si nécessaire. Ouvrez dans VS Code le dossier `sandbox-react` qui contient `compose.yaml`.
2. Dans le terminal de ce dossier, lancez la commande suivante.

```sh
docker compose up --build
```

3. Quand Vite est prêt, ouvrez [la première activité](http://localhost:5173/#01). Laissez ce terminal ouvert. Pour travailler en arrière-plan, utilisez `docker compose up -d --build --wait`.
4. Modifiez le fichier indiqué dans la fiche et enregistrez-le. Vite actualise l’aperçu. Pour arrêter le service, lancez `docker compose down` dans un deuxième terminal à la même racine. Vos modifications restent dans le dossier sur votre ordinateur.

## Faire un exercice

Chaque fiche décrit le résultat à obtenir. Comparez votre réalisation à l’essai proposé. Les bonus sont facultatifs.

Les activités de création fournissent un point de départ minimal. Pour le débogage, vous disposez d’une application à corriger. Les ateliers 08, 14, 20, 24, 30 et 34 portent sur le tableau de bord. Chaque dossier est indépendant.

Vous pouvez ouvrir directement une fiche par numéro, par exemple [26 · Filtrer deux étagères indépendamment](http://localhost:5173/#26). Chaque fiche présente le besoin, l’objectif, les fichiers fournis et les observations à vérifier. Les mêmes consignes apparaissent dans le cours. Les chemins sont relatifs à `sandbox-react`.

### Ouvrir les fichiers

- Commencez par le numéro de l’exercice ou recherchez un sujet sur les cinq jours. Chaque fiche indique le chemin à ouvrir dans VS Code. Le bouton de copie facilite la recherche du fichier avec Ctrl+P ou Cmd+P.
- Pour le 01, créez le compteur dans `exercices/01/index.html` et `exercices/01/main.js`. Vérifiez la séquence 5 → 0 → 1.
- Les erreurs de comportement dans certains fichiers de départ font partie de la consigne. Les activités en terminal affichent la commande à exécuter. « Ouvrir seul » permet d’observer le titre de la page, les routes et les requêtes réseau.
- Chaque dossier numéroté fournit son propre point de départ. Pour les fiches 12, 22 et 34, complétez `reponses.md`. La fiche 30 fournit un composant à réorganiser et des tests.

- « Marquer comme terminé » enregistre une progression manuelle dans ce navigateur pour cette adresse et ce port. Cliquez à nouveau pour l’annuler. Les tests vérifient le fonctionnement de départ et les cas déjà écrits. Ils ne corrigent pas automatiquement vos réponses.
- Pour repartir d’un fichier initial, extrayez une seconde copie de l’archive et récupérez uniquement le fichier concerné. Redémarrer Docker conserve le code modifié.

## Hooks personnalisés

Le [08A](http://localhost:5173/#08A) propose de créer `useToggle`. Deux exercices facultatifs du jour 4 permettent ensuite de pratiquer séparément le filtrage local avec [26 · useSearch](http://localhost:5173/#26) et l’annulation de requêtes avec [26A · useCities et AbortController](http://localhost:5173/#26A).

## Approfondissements facultatifs

Après les cinq jours, les activités 35 à 41 sont facultatives. Leur progression est comptée séparément. L’activité 29 du jour 4 sert de découverte du cache. Vous pouvez la réserver pour cette séance.

- [35 · Zustand](http://localhost:5173/#35) — Modifiez `exercices/35/Favorites.jsx` pour synchroniser la classe, le compteur et la vue des favoris.
- [36 · TanStack Query](http://localhost:5173/#36) — Modifiez `exercices/36/Groups.jsx` pour que chaque groupe conserve sa progression.

- [37 · Librairie](http://localhost:5173/#37) et [38 · Genres](http://localhost:5173/#38) utilisent TanStack Router. Le catalogue est disponible localement et via `GET /api/books`.
- [38A · Nombres amis](http://localhost:5173/#38A) — Pour tester une adresse directe, utilisez `/exercices/38A/amis/220`. Dans le routeur, le chemin reste `/amis/$nombre`. Le serveur Express de l’extension est monté sous `/api/amis`. Il renvoie le statut 501 tant que le calcul reste à écrire.
- [38B · Monty Hall](http://localhost:5173/#38B) — La page de jeu se trouve sous `/exercices/38B/monty/jouer`. Pour tester une simulation par son adresse, ouvrez `/exercices/38B/monty/statistiques/10000`. L’API du bonus est montée sous `/api/monty` et répond avec le statut 501 tant que la simulation reste à écrire.
- [39 · Espace privé](http://localhost:5173/#39), [40 · Autorisations](http://localhost:5173/#40) et [41 · Tableau de bord](http://localhost:5173/#41) disposent chacun d’un formulaire de connexion et d’une page vide à compléter.

Chaque application dispose de ses propres routes sous `/exercices/NN`. Par exemple, la route `/dashboard/profil` du 39 s’ouvre à l’adresse `/exercices/39/dashboard/profil`. Dans les composants, les chemins sont relatifs à la racine de l’application. Les exercices fournissent le routeur et un `QueryClientProvider`.

Le contexte du routeur expose `auth.currentUser()` (compte ou `null`), `auth.request('/api/eleves')` (réponse HTTP avec le jeton envoyé dans la requête), `auth.logout()` (oubli local du jeton) et `queryClient`. Le formulaire ouvre `/dashboard` après connexion. Seul un onglet ouvert avec « Ouvrir seul » affiche l’adresse complète de l’exercice.

## Navigation du jour 3

Les exercices 19 et 20 utilisent TanStack Router pour ouvrir un article ou une fiche. En 21A, créez un mini-blog. En 23 et 24, la même bibliothèque gère la navigation entre le formulaire et les pages privées. Les adresses de chaque exercice sont relatives au `basepath` défini dans `main.jsx`.

## Mini-blog et JWT · 21A à 21E

Pour observer une adresse, ouvrez la fiche seule. Chaque exercice possède sa propre racine. Par exemple, la page `/profile` de 21C se trouve sous `/exercices/21C/profile`. Le routeur tient déjà compte de ce préfixe.

Les applications 21B, 21C et 21D ont chacune leur API Express sous `/exercices/21B/api`, `/exercices/21C/api` et `/exercices/21D/api`. Dans les fichiers des exercices, utilisez les chemins `/api/…`. Les fonctions fournies ajoutent le préfixe. Les cookies sont séparés. Utilisez `demo@example.com` et le code fictif `Demo123456!`. Après une modification côté serveur, reconnectez-vous si la clé a changé.

En 21D, le JWT expire après 30 secondes. Le serveur conserve la session de renouvellement en mémoire pendant sept jours au maximum. L’exercice 21E se traite sur papier ou dans `reponses.md`. Les ports 8080 et 8081 concernent le projet Docker autonome.

## API pédagogique

Pour le [26A](http://localhost:5173/#26A), `GET /api/cities?q=Ly` renvoie `["Lyon", "Lys-lez-Lannoy"]` sans connexion préalable. La réponse pour « L » est volontairement plus lente que celle pour « Lyon ».

Le service Vite héberge aussi `/api`. Les comptes fictifs `prof` et `visiteur` utilisent le code `atelier`. Seul `prof` peut consulter et modifier les progressions. Le jeton expire au bout de cinq minutes. Un rechargement complet de l’application demande de se reconnecter.

Les exercices 23, 24 et 39 à 41 utilisent une API distincte avec un jeton Bearer. Les validations de l’API restent en mémoire jusqu’au redémarrage du serveur. Pour retrouver Ada à 2 et Lin à 0, lancez `docker compose restart sandbox` et rechargez la page. Les coches de progression du parcours restent enregistrées.

Les exercices 19 et 30 lisent chacun leur fichier JSON dans `public/exercices/`. Restaurez le contenu initial après les essais de données invalides.

La publication du port est limitée à la machine locale. Utilisez des données fictives. Le dossier de travail est monté en écriture dans le conteneur. Réservez cet environnement à du code de confiance et à la formation locale.

## Commandes utiles

Depuis le dossier contenant `compose.yaml`, avec le service démarré, lancez une commande à la fois.

| Besoin | Commande |
| --- | --- |
| Voir l’état du service | `docker compose ps` |
| Suivre le serveur | `docker compose logs -f sandbox` |
| Tester le schéma de l’exercice 17 | `docker compose exec sandbox node exercices/17/check.js` |
| Exécuter un exercice de test | `docker compose exec sandbox npm test -- exercices/32` |
| Exécuter tous les tests | `docker compose exec sandbox npm test` |
| Vérifier les pages, les liens directs et les droits de l’API | `docker compose exec sandbox npm run smoke` |
| Vérifier ESLint, les tests et la compilation | `docker compose exec sandbox npm run check` |
| Formater un fichier | `docker compose exec sandbox npx prettier --write exercices/04/main.jsx` |

## Configuration et dépannage

- Si le port est occupé, copiez `.env.example` vers `.env`, réglez `SANDBOX_PORT=5174` et relancez `docker compose up -d --build --wait`. Ouvrez alors [localhost sur le port 5174](http://localhost:5174/).
- Si un aperçu reste figé, vérifiez l’enregistrement du fichier, le bouton de rechargement et les journaux. Gardez `WATCH_POLL=true` dans `.env` pour les dossiers partagés avec Docker Desktop. Si Docker refuse le montage, autorisez le partage du dossier dans Docker Desktop.
- Les dépendances sont conservées dans le volume Docker `dependencies`. Après une modification de `package-lock.json`, relancez la construction. Le démarrage vérifie le verrou avant de réutiliser les dépendances.
- Pour travailler sans Docker, utilisez Node 24, lancez `npm ci` puis `npm run dev`. Dans les commandes des fiches, omettez `docker compose exec sandbox`. Arrêtez la version Docker avant d’utiliser le même port en local.

## Outils inclus

React 19, React DOM, Vite, TanStack Router et ses Devtools, Express, cookie-parser, Zod, React Hook Form et ses résolveurs, Zustand, TanStack Query, jose, Markdown-it, Vitest, Testing Library, jsdom, ESLint, Prettier et fflate. Les versions sont fixées dans `package.json` et `package-lock.json`.

## Distribution

Exécutez `docker compose exec sandbox npm run pack` depuis une copie de départ. La seule archive produite est `exports/sandbox-react-etudiant.zip`. Elle contient les énoncés, les fichiers de départ, les tests et les outils de travail. Conservez les solutions en dehors de ce dossier et du serveur qui héberge le cours.

Les archives reprennent les fichiers de travail au moment de la commande. Vérifiez vos modifications avant de les distribuer. Les dépendances installées, les fichiers de compilation, les précédentes archives et le fichier local `.env` sont exclus.
