# Exercice 05 · Corriger une validation et repartir de zéro

Fichier de travail · `exercices/05/main.jsx`

Deux joueurs marquent des points. L’arbitre veut pouvoir annuler un point attribué par erreur ou remettre le score d’un seul joueur à zéro.

**Objectif** — Modifier l’état local d’un composant sans toucher à celui de son voisin.

**Départ** — Chaque `Counter` possède son propre `count` et un bouton « +1 ». Ada et Lin commencent à zéro.

1. Dans `Counter`, ajoutez « −1 » à côté de « +1 ». Empêchez le score de devenir négatif.
2. Ajoutez « Recommencer » pour effacer le score de cette carte.
3. Donnez deux points à Ada et un à Lin. Retirez un point à Ada puis remettez son score à zéro.

**Vérification** — Ada affiche 0, son bouton « −1 » est désactivé et Lin reste à 1. Ajoutez un point à Ada. Les deux joueurs ont maintenant 1.

**À rendre** — Les deux boutons et les scores observés. Comment chaque joueur conserve-t-il son score ?

## Indices

1. Placez les nouveaux boutons dans la section du joueur.
2. Quelle fonction de mise à jour est déjà disponible dans cette instance ?
