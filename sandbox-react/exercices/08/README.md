# Atelier 08 · Mettre à jour une fiche et le total de la classe

Fichiers de travail · `exercices/08/App.jsx` · `exercices/08/Counter.jsx` · `exercices/08/main.jsx`

Le formateur veut voir à la fois les validations de chaque étudiant et le total de la classe. Chaque personne peut valider cinq exercices.

**Objectif** — Choisir où conserver une donnée utilisée par plusieurs composants.

**Départ** — `main.jsx` affiche deux compteurs à zéro. `App.jsx` contient déjà les bonnes données dans `initialStudents`, avec deux validations pour Ada et aucune pour Lin. `Counter.jsx` affiche une carte.

1. Dessinez les liens entre `App` et les deux cartes. Choisissez où conserver les progressions.
2. Affichez le total au-dessus des cartes et la progression de chacun sur cinq. Un clic doit modifier une seule fiche.
3. Affichez `App` depuis `main.jsx` et testez le plafond individuel.

**Vérification** — Suivez ces actions dans l’ordre.

| Action | Ada | Lin | Total |
|---|---|---|---|
| Ouverture | 2 / 5 | 0 / 5 | 2 |
| Trois clics pour Ada | 5 / 5, bouton désactivé | 0 / 5 | 5 |
| Un clic pour Lin | 5 / 5 | 1 / 5 | 6 |

**À rendre** — Les trois fichiers et le schéma. Pourquoi le total peut-il dépasser cinq ?

## Indices

1. Quel composant a besoin des deux progressions ?
2. Le total peut-il changer indépendamment des deux cartes ?
