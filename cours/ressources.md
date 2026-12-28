## Les cinq compteurs et les schémas interactifs
Téléchargez et **décompressez** [l’archive des compteurs](exemples/compteurs.zip). Gardez le dossier `lib` à côté des pages HTML. Ouvrez-les par double-clic dans un navigateur et comparez leur code avec un éditeur.

| Étape | Exemple autonome | Point à observer |
|---|---|---|
| 1 | [DOM](exemples/01.html) | Les écritures dans la page |
| 2 | [createElement](exemples/02.html) | La description des éléments |
| 3 | [JSX](exemples/03.html) | Le même arbre en balises |
| 4 | [Composants](exemples/04.html) | Deux vues partagent la valeur |
| 5 | [État](exemples/05.html) | Chaque instance garde sa mémoire |

Les fichiers locaux incluent React et React DOM 18.3.1. Le petit transformateur JSX utilise Sucrase. [Licences des bibliothèques](exemples/lib/LICENCES.txt)

[Guide des Hooks et cas d’usage](guide-hooks.html) · [Démo de recherche autonome](exemples/recherche.html)

### Schémas à manipuler

- [DOM](dom.html#2) · [JSX](jsx.html#1) · [Les deux arbres](composants.html#1) · [Les props](dashboard.html#1)
- [État local](etat.html#2) · [Du clic au rendu](etat.html#4) · [Référence](guide-hooks.html#4) · [Effet](guide-hooks.html#6) · [Mémorisation](guide-hooks.html#8)
- [Contexte](contexte.html#1) · [Clés de liste](qualite.html#1) · [Zustand](zustand.html#2) · [TanStack Query](tanstack-query.html#3)

## Fichiers pour la pratique
Les 36 fiches peuvent être ouvertes directement par numéro. Pour travailler dans les fichiers fournis, décompressez l’archive étudiante et ouvrez un terminal dans `sandbox-react`, à côté de `compose.yaml`.

```bash
docker compose up --build
```

Une fois Vite démarré, ouvrez [la sandbox](http://localhost:5173/) ou le lien de la fiche dans le cours. Les chemins partent de `sandbox-react`. Gardez ce terminal ouvert. Pour une commande d’exercice, ouvrez un second terminal au même endroit.

**Avec Node 24 installé localement**, vous pouvez aussi exécuter `npm ci` puis `npm run dev` dans `sandbox-react`. Utilisez l’adresse indiquée par Vite et omettez `docker compose exec sandbox` dans les commandes des fiches.

**Projet fil rouge.** Chaque étape du tableau de bord fournit un point de départ. Conservez une copie à chaque jalon si vous poursuivez votre propre projet. Les archives suivantes permettent d’explorer les démonstrations séparément.

- [Compteur prêt pour Vite](exemples/depart.zip) · Départ de l’atelier J1.
- [Données de démonstration](exemples/eleves.json) · À placer dans `public/` au début du jour 3.
- [Ateliers des jours 2 et 4 et approfondissements](exemples/ateliers.zip) · Dossier séparé. Lancez `npm ci` puis `npm run dev`. [Ouvrir les démonstrations](exemples/ateliers/index.html) · [Licences](exemples/ateliers/licences.md).
- [API locale à intégrer au jour 3](exemples/api.zip) · [Lire les consignes d’installation](jwt.html#2).

[Récapitulatif des 19 Hooks](guide-hooks.html#11) · [Démonstrations complémentaires](approfondir.html) · [Exercices et ateliers par numéro](ressources.html#exercices)

### Après les cinq jours · Approfondissements facultatifs

- [Zustand · exercice 35](zustand.html) pour retrouver ses favoris dans une autre vue.
- [TanStack Query · exercice 36](tanstack-query.html) pour relire les scores du groupe modifié.

Faites les exercices dans la sandbox. Depuis `sandbox-react`, lancez `docker compose up --build`. Les démonstrations restent dans le cours. Pour en modifier le code séparément, décompressez [les ateliers Vite](exemples/ateliers.zip) et suivez leur README.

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
- [React, rendu et commit](https://react.dev/learn/render-and-commit) et [création de la racine](https://react.dev/reference/react-dom/client/createRoot)
- [React, synchroniser un système extérieur](https://react.dev/learn/synchronizing-with-effects)
- [Zustand · créer un store](https://zustand.docs.pmnd.rs/reference/apis/create)
- [Zod](https://zod.dev/basics), [React Hook Form](https://react-hook-form.com/get-started) et [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults)
- [Vite, guide de démarrage](https://vite.dev/guide/) et [React Router, routes déclaratives](https://reactrouter.com/start/declarative/routing)
- [RFC 8725, validation des JWT](https://www.rfc-editor.org/rfc/rfc8725.html) et [OWASP, sécurité des services REST](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html)
- [Vitest, environnements](https://vitest.dev/guide/environment.html) et [Testing Library, interactions](https://testing-library.com/docs/user-event/intro/)

**À retenir** — Une même donnée alimente plusieurs vues. Cherchez d’abord qui la possède, puis ce qui peut la modifier et comment en vérifier le résultat.
