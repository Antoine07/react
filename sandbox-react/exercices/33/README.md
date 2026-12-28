# Exercice 33 · Retrouver la note d’Ada après un tri

Fichier de travail · `exercices/33/main.jsx`

Un jury saisit des observations sur deux candidatures. Après un changement d’ordre, le commentaire d’Ada apparaît sur la fiche de Lin.

**Objectif** — Préserver l’identité d’un composant lors d’un tri et afficher un total cohérent dès le premier rendu.

**Départ** — Deux cartes affichent Ada puis Lin. Les scores valent 2 et 0. Chaque carte contient une note modifiable. Le bouton « Inverser les cartes » est déjà disponible.

1. Saisissez « À revoir » pour Ada et laissez la note de Lin vide. Inversez les cartes. Comparez le résultat avec votre prédiction.
2. Faites en sorte que chaque note accompagne sa personne. Le total doit également être juste dès le premier rendu sans mise à jour supplémentaire.
3. Relancez la page, saisissez la note à nouveau et inversez deux fois les cartes.

**Vérification** — Ada conserve « À revoir » en première comme en deuxième position. La note de Lin reste vide et le total vaut toujours 2.

**À rendre** — Le code et un tableau avant/après indiquant la personne associée à la note et le total. Justifiez les deux changements.

## Indices

1. Lors d’un tri, qu’est-ce qui reste stable pour chaque candidat ?
2. Avec les scores disponibles, quelle information faut-il encore mémoriser pour obtenir le total ?
