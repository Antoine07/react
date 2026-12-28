# Exercice 11 · Éviter de retrier un catalogue de produits

Fichier de travail · `exercices/11/main.jsx`

Dans une boutique, le catalogue compte 20 000 produits. Le passage au thème sombre relance le tri, alors que le client conserve sa recherche.

**Objectif** — Mesurer les calculs évitables et mémoriser le résultat d’un filtre avec `useMemo`.

**Départ** — Dans `Catalog`, `searchProducts` filtre puis trie les produits. Ouvrez l’aperçu seul et affichez la console. La ligne « Calcul du filtre » compte les exécutions.

1. Cherchez « Souris », puis changez deux fois de thème. Notez le nombre de calculs supplémentaires provoqués par les deux clics.
2. Utilisez `useMemo` pour éviter de retrier les produits lors d’un changement de thème. Refaites la mesure.
3. Remplacez « Souris » par « Clavier », puis « XYZ ». Essayez ensuite une liste de dépendances vide, observez l’anomalie et rétablissez votre version.

**Vérification** — Les deux changements de thème ne déclenchent plus de tri. « Souris » et « Clavier » donnent chacun 5 000 produits, avec des premiers titres différents. « XYZ » donne zéro résultat.

**À rendre** — La ligne modifiée et les deux mesures. Pourquoi contrôler aussi le premier titre ?

## Indices

1. Quelles données `searchProducts` utilise-t-elle réellement ?
2. Le thème change-t-il les produits qui correspondent au texte ?
