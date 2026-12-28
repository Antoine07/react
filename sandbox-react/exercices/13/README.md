# Exercice 13 · Suivre la recherche dans le titre de l’onglet

Fichier de travail · `exercices/13/App.jsx`

Un formateur surveille une recherche pendant qu’il travaille dans un autre onglet. Il veut lire le nombre de résultats directement dans le titre.

**Objectif** — Synchroniser un élément du navigateur avec React et rétablir sa valeur au démontage.

**Départ** — La liste contient Ada et Lin. Le champ filtre les noms, « Effacer » rétablit la liste et `resultCount` donne le nombre visible. Le bouton « Masquer la liste » retire le composant de la page. Ouvrez l’aperçu seul et notez son titre initial avant de modifier le code.

1. Faites afficher « 2 résultat(s) » dans le titre au départ. Le titre doit suivre les changements du nombre de résultats.
2. Cherchez « Lin », remplacez par « xyz », puis cliquez sur « Effacer ». Observez l’onglet à chaque étape.
3. Essayez une liste de dépendances vide, puis corrigez le problème. Quand la liste est retirée de la page, restaurez le titre initial.

**Vérification** — Les trois actions donnent « 1 résultat(s) », « 0 résultat(s) » et « 2 résultat(s) ». Cliquez sur « Masquer la liste ». Le titre initial doit revenir. Réaffichez la liste pour vérifier que la synchronisation reprend.

**À rendre** — L’effet, les trois titres et une explication du résultat avec `[]`.

## Indices

1. Quelle valeur doit provoquer une nouvelle synchronisation ?
2. Quand et où récupérer le titre à restaurer ?
