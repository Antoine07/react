# Exercice 26 · Créer deux recherches indépendantes avec un Hook personnalisé

Fichier de travail · `exercices/26/App.jsx`

Un organisateur consulte deux groupes de participants. Chaque groupe doit avoir son propre champ de recherche. Une saisie dans l’un doit laisser l’autre intact.

**Objectif** — Réutiliser la logique d’un Hook personnalisé tout en conservant deux saisies indépendantes.

**Départ** — Ouvrez `App.jsx`. Le premier groupe fonctionne déjà et `useSearch` est importé. Modifiez seulement `App.jsx`. Les deux groupes utiliseront volontairement les mêmes noms.

| Fichier fourni | Rôle |
|---|---|
| `App.jsx` | Affiche le groupe A avec Ada et Lin |
| `useSearch.js` | Conserve la saisie et renvoie les résultats |
| `model.js` | Filtre les noms |

1. Créez un composant réutilisable `Group` qui affiche un libellé, un champ et les noms correspondants.
2. Utilisez le Hook fourni pour gérer la recherche.
3. Affichez les groupes A et B. Vider un champ doit réafficher tous les noms de son groupe.

**Vérification** — Testez les actions dans cet ordre.

| Action | Noms dans A | Noms dans B |
|---|---|---|
| Ouverture | Ada, Lin | Ada, Lin |
| Taper « Ada » dans A | Ada | Ada, Lin |
| Taper « Lin » dans B | Ada | Lin |
| Vider A | Ada, Lin | Lin |

**À rendre** — Le composant et ses deux appels. Pourquoi les deux groupes peuvent-ils utiliser la même fonction `useSearch` sans partager le texte saisi ?

## Indices

1. Quelle partie de l’interface se répète ? Quelle information distingue les deux groupes ?
2. Combien de valeurs de recherche faut-il pouvoir conserver en même temps ?
