# Exercice 22 · Distinguer une erreur de connexion d’un accès refusé

Fichier de travail · `exercices/22/reponses.md`

Les comptes `prof` et `visiteur` utilisent le code fictif `atelier`. Seul `prof` peut lire la liste. Un jeton expire après cinq minutes.

Dans `reponses.md`, indiquez pour chaque requête le statut attendu parmi 200, 401 et 403, puis le message ou l’action à proposer.

- `prof` essaie de se connecter avec un mauvais code.
- `visiteur` se connecte avec le bon code.
- Ce visiteur demande aussitôt la liste.
- Un professeur demande la liste six minutes après sa connexion, avec le même jeton.
