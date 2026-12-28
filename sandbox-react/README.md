# Sandbox React · 5 jours, 34 activités et 2 approfondissements

Le dossier `sandbox-react` contient tout le nécessaire pour travailler indépendamment du support de cours. Les exemples et les consignes sont en français. Le code utilise des noms de variables et de fonctions en anglais.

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

Chaque activité indique le degré d’aide proposé. Vous pouvez aussi rechercher ces termes dans la sandbox.

- **Manipulation guidée** — Suivez les étapes et observez ce que chaque modification produit.
- **Application** — Adaptez une technique déjà rencontrée à un nouveau besoin.
- **Exercice autonome** — Choisissez et justifiez une solution, puis vérifiez le résultat avec le scénario fourni.
- **Projet fil rouge** — Les ateliers 08, 14, 20, 24, 30 et 34 jalonnent le tableau de bord. Chaque étape fournit une base de travail. Vous pouvez aussi poursuivre dans votre propre projet.

Vous pouvez ouvrir directement une fiche par numéro, par exemple [26 · Deux recherches indépendantes](http://localhost:5173/#26). Chaque fiche présente le besoin, l’objectif, les fichiers fournis et les observations à vérifier. Les mêmes consignes apparaissent dans le cours. Les chemins sont relatifs à `sandbox-react`.

### Ouvrir les fichiers

- Commencez par le numéro de l’exercice ou recherchez un sujet sur les cinq jours. Chaque fiche indique le chemin à ouvrir dans VS Code. Le bouton de copie facilite la recherche du fichier avec Ctrl+P ou Cmd+P.
- Pour le 01, ouvrez `exercices/01/index.html` et `exercices/01/main.js`. Essayez le bouton « +1 », ajoutez la remise à zéro demandée, enregistrez et vérifiez la séquence 5 → 0 → 1.
- Les erreurs de comportement dans certains fichiers de départ font partie de la consigne. Consultez les indices après votre premier essai. Les activités en terminal affichent la commande à exécuter. « Ouvrir seul » permet d’observer le titre de la page, les routes et les requêtes réseau.
- Les dossiers numérotés ont leur propre point de départ. Le [tableau de bord](http://localhost:5173/dashboard/) sert de projet commun aux ateliers 30 et 34. Les [ateliers](http://localhost:5173/ateliers/) proposent des exemples à manipuler.
- « Marquer comme terminé » enregistre une progression manuelle dans ce navigateur pour cette adresse et ce port. Cliquez à nouveau pour l’annuler. Les tests vérifient le fonctionnement de départ et les cas déjà écrits. Ils ne corrigent pas automatiquement vos réponses.
- Pour repartir d’un fichier initial, extrayez une seconde copie de l’archive et récupérez uniquement le fichier concerné. Redémarrer Docker conserve le code modifié.

## Approfondissements facultatifs

Après les cinq jours, les activités 35 et 36 se font dans l’ordre de votre choix. Leur progression est comptée séparément. L’activité 29 du jour 4 sert de découverte du cache. Vous pouvez la réserver pour cette séance.

- [35 · Zustand](http://localhost:5173/#35) — Essayez la [sélection partagée](http://localhost:5173/ateliers/?demo=choice), puis modifiez `exercices/35/Favorites.jsx` pour synchroniser la classe, le compteur et la vue des favoris.
- [36 · TanStack Query](http://localhost:5173/#36) — Essayez la [réservation](http://localhost:5173/ateliers/?demo=booking), puis corrigez `exercices/36/Groups.jsx` pour que chaque groupe conserve sa progression.

Ces deux activités utilisent des données en mémoire. Le rechargement complet de leur aperçu réinitialise leurs valeurs sans toucher au tableau de bord.

## API pédagogique

Le service Vite héberge aussi `/api`. Les comptes fictifs `prof` et `visiteur` utilisent le code `atelier`. Seul `prof` peut consulter et modifier les progressions. Le jeton expire au bout de cinq minutes. Un rechargement complet de l’application demande de se reconnecter.

Les exercices 23 et 24 et le tableau de bord utilisent la même API. Les validations de l’API restent en mémoire jusqu’au redémarrage du serveur. Pour retrouver Ada à 2 et Lin à 0, lancez `docker compose restart sandbox` et rechargez la page. Les coches de progression du parcours restent enregistrées.

Les exercices 19 et 20 lisent chacun leur fichier JSON dans `public/exercices/`. Restaurez le contenu initial après les essais de données invalides.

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

React 19, React DOM, Vite, React Router, Zod, React Hook Form et ses résolveurs, Zustand, TanStack Query, jose, Markdown-it, Vitest, Testing Library, jsdom, ESLint, Prettier et fflate. Les versions sont fixées dans `package.json` et `package-lock.json`.

## Distribution

Exécutez `docker compose exec sandbox npm run pack` depuis une copie de départ. La seule archive produite est `exports/sandbox-react-etudiant.zip`. Elle contient les énoncés, les indices, les exemples et les fichiers de travail. Conservez les solutions en dehors de ce dossier et du serveur qui héberge le cours.

Les archives reprennent les fichiers de travail au moment de la commande. Vérifiez vos modifications avant de les distribuer. Les dépendances installées, les fichiers de compilation, les précédentes archives et le fichier local `.env` sont exclus.
