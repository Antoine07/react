# Exercice 07 · Réparer un import et vérifier la version compilée

Fichiers de travail · `exercices/07/main.jsx` · `exercices/07/Counter.jsx`

Une équipe déplace un compteur dans un fichier séparé. Vous devez diagnostiquer une erreur d’import avant la livraison.

**Objectif** — Relier le type d’export d’un composant à la syntaxe de son import.

**Départ** — `main.jsx` affiche deux compteurs. `Counter.jsx` exporte le composant par défaut. Vérifiez que l’aperçu fonctionne avant l’expérience.

1. Dans `main.jsx`, remplacez volontairement l’import de `Counter` par `import { Counter } from './Counter.jsx'`. Gardez l’export tel quel.
2. Rechargez. Relevez le message de la console et proposez deux façons de rendre les deux fichiers compatibles.
3. Appliquez une réparation, puis lancez la compilation avec la commande fournie.

**Vérification** — Après rechargement, un clic pour Ada donne 1 et Lin reste à zéro. La compilation se termine sans erreur et crée `dist` à la racine de la sandbox.

**À rendre** — Les deux réparations envisagées, celle choisie et le résultat de la compilation.

```bash
docker compose exec sandbox npm run build
```

## Indices

1. Que signifie `default` dans la déclaration du composant ?
2. Dans quel cas doit-on utiliser des accolades pour importer une valeur ?
