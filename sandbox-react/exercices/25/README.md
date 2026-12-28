# Exercice 25 · Tester la recherche sans afficher de composant

Fichiers de travail · `exercices/25/model.js` · `exercices/25/check.js`

Dans un annuaire d’inscriptions, chercher « LIN » ne retrouve pas « Lin ». Le même filtre doit aussi servir à préparer un export sans ouvrir le site.

**Objectif** — Tester une fonction JavaScript indépendamment de React et préserver ses données d’entrée.

**Départ** — `model.js` exporte déjà `filterStudents`. La fonction exige une égalité exacte. Le script `check.js` contient deux fiches, Ada puis Lin, et affiche plusieurs résultats dans le terminal.

1. Lancez le script fourni et relevez le résultat de chaque appel.
2. Modifiez le filtre pour reconnaître une partie du prénom, sans tenir compte de la casse ni des espaces extérieurs de la saisie.
3. Ajoutez un essai avec `'in'`. Comparez le tableau d’origine avant et après les recherches.

**Vérification** — `' LIN '` et `'in'` retrouvent seulement Lin. La chaîne vide retrouve Ada et Lin. Le tableau d’origine garde les deux mêmes fiches dans le même ordre.

**À rendre** — La fonction et le relevé des trois essais. Pourquoi vérifier aussi le tableau d’origine ?

```bash
docker compose exec sandbox node exercices/25/check.js
```

## Indices

1. Que faut-il comparer pour que « L » et « l » soient équivalents ?
2. Quelle méthode de tableau conserve les éléments qui répondent à une condition ?
