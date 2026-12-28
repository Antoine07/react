# Exercice 01 · Remettre le compteur à zéro

Fichiers de travail · `exercices/01/index.html` · `exercices/01/main.js`

Une borne compte les cinq participants d’une manche. Une fois la manche complète, l’animateur veut en démarrer une autre sans recharger la page.

**Objectif** — Synchroniser une variable JavaScript et les éléments visibles de la page.

**Départ** — `index.html` contient le nombre et le bouton « +1 ». Dans `main.js`, `count` mémorise le nombre et `renderCounter` actualise la page.

1. Cliquez cinq fois sur « +1 ». Repérez la ligne qui désactive le bouton.
2. Ajoutez un bouton « Reprendre » à côté de « +1 ».
3. Dans `main.js`, faites repartir le compteur de zéro au clic sur ce nouveau bouton. Gardez `renderCounter` comme seul endroit qui actualise le nombre et le bouton « +1 ».

**Vérification** — Atteignez 5, cliquez sur « Reprendre », puis sur « +1 ». Vous devez lire 5 → 0 → 1.

**À rendre** — Les deux fichiers modifiés. Pourquoi changer uniquement le texte affiché laisserait-il la borne bloquée ?

## Indices

1. Donnez un identifiant distinct au nouveau bouton.
2. Après avoir changé la valeur en mémoire, quelle fonction sait aussi réactiver « +1 » ?
