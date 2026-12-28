# Exercice 21 · Partager un thème entre les cartes

Fichier de travail · `exercices/21/main.jsx`

En projection, le formateur veut passer toutes les cartes en mode sombre sans perdre les scores ni changer ce qu’ils représentent.

**Objectif** — Distribuer une préférence avec `useContext` sans mélanger deux réglages indépendants.

**Départ** — Les cartes d’Ada et de Lin ont chacune leur score. Le contexte `DisplayContext` permet déjà d’alterner entre les validations et le travail restant.

1. Déclarez un second contexte `ThemeContext` pour le thème. Dans `App`, ajoutez un bouton « Changer le thème » et un état pour retenir le choix.
2. Rendez ce thème accessible aux deux cartes en conservant le réglage de l’affichage.
3. Dans `StudentCard`, lisez le thème. Rendez le nom et le score lisibles en blanc sur fond vert foncé en mode sombre.

**Vérification** — Validez une fois pour Ada. Changez de thème puis cliquez sur « Voir le reste ». Les deux cartes affichent respectivement 4 et 5. Revenez au thème clair. Les nombres restent inchangés.

**À rendre** — Le code et une phrase distinguant le rôle de `useState` et celui de `useContext`.

## Indices

1. Où se trouve le parent commun des cartes ?
2. Comment fournir deux valeurs différentes au même ensemble de composants ?
