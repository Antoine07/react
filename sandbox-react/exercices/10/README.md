# Exercice 10 · Créer un compte à rebours de 30 secondes

Fichier de travail · `exercices/10/main.jsx`

Un jeu laisse trente secondes pour répondre à une question. L’animateur peut suspendre la partie, la reprendre ou relancer une manche.

**Objectif** — Piloter un intervalle avec `useEffect` et l’arrêter au bon moment.

**Départ** — Le fichier contient un chronomètre `Stopwatch` qui compte en montant. Il possède déjà un bouton de démarrage et de pause.

1. Transformez-le en `Countdown` et affichez ce composant à la place du chronomètre. Commencez à 30 en pause.
2. Retirez une seconde par intervalle. À zéro, affichez « Temps écoulé » et bloquez le démarrage.
3. Ajoutez « Recommencer » pour revenir à 30 en pause, même pendant une manche.

**Vérification** — Réglez provisoirement la durée à 3. Faites deux pauses et reprises. Le décompte doit rester fixe en pause, reprendre sans accélérer et s’arrêter à zéro. Essayez « Recommencer » en cours de jeu, puis rétablissez 30.

**À rendre** — Le composant et une explication du rôle du nettoyage lors d’une pause.

## Indices

1. À quels moments faut-il qu’un intervalle existe ?
2. Que doit devenir l’ancien intervalle lorsque le décompte atteint zéro ?
