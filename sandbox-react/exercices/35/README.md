# Exercice 35 · Partager les favoris avec Zustand

Fichier de travail · `exercices/35/Favorites.jsx`

Un formateur veut retrouver rapidement les personnes qu’il suit. Il clique sur « Ajouter Lin », mais le compteur des favoris reste à zéro.

**Objectif** — Faire partager une sélection à plusieurs vues avec Zustand.

**Départ** — `Favorites.jsx` contient une liste, une vue « Favoris », des boutons et un store. Tout fonctionne localement. Rechargez la page pour repartir sans favoris.

1. Permettez d’ajouter et de retirer une personne depuis sa carte, sans doublons.
2. Gardez le compteur de navigation, les libellés des boutons et la liste des favoris en accord après chaque clic.
3. Permettez de passer de « Classe » à « Favoris » sans perdre la sélection. Prévoyez le cas d’une liste vide.

**Vérification** — Ajoutez Lin, puis Ada. Ouvrez les favoris, retirez Lin, puis Ada. Le compteur suit 0 → 1 → 2 → 1 → 0. Après le premier retrait, seule Ada reste visible. Après le second, lisez « Aucun favori ». Revenez à « Classe » pour retrouver les deux personnes.

**À rendre** — Le fichier modifié. Quelle information doit être partagée ? Pourquoi le choix de la vue peut-il rester local ?

## Indices

1. Quelles vues lisent la même sélection ?
2. Une carte a besoin d’un booléen et la navigation d’un nombre. Peut-on déduire les deux d’une seule liste ?
