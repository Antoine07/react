# Exercice 03 · Corriger un bouton qui se déclenche tout seul

Fichier de travail · `exercices/03/main.jsx`

Un animateur valide cinq étapes de jeu. Le bouton doit attendre le clic et indiquer le nombre d’étapes restantes.

**Objectif** — Distinguer une fonction transmise à React d’une fonction exécutée pendant le rendu.

**Départ** — Le fichier fourni fonctionne. Un collègue propose de remplacer son bouton par cette ligne. Analysez-la sur papier, sans l’exécuter.

```jsx
<button disabled="false" onClick={increment()}>Valider</button>
```

1. Repérez ce qui déclencherait `increment` avant le premier clic et ce qui rendrait le bouton inactif.
2. Dans le fichier fourni, gardez le nombre d’étapes réalisées dans `output`. Adaptez le bouton pour afficher le nombre restant.
3. Bloquez la validation à cinq étapes.

**Vérification** — Au départ, lisez 0 et « Valider · 5 à faire ». Après un clic, lisez 1 et « Valider · 4 à faire ». Après cinq clics, lisez 5 et « Valider · 0 à faire » sur un bouton désactivé.

**À rendre** — Le JSX du bouton et une phrase pour chacune des deux erreurs de la proposition.

## Indices

1. Quelle différence y a-t-il entre `increment` et `increment()` ?
2. La chaîne `"false"` et le booléen `false` ont-ils le même type ?
