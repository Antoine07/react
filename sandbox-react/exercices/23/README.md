# Exercice 23 · Garder la session pendant une panne réseau

Fichier de travail · `exercices/23/App.jsx`

Une coupure réseau renvoie le professeur au formulaire de connexion. Il devrait pouvoir réessayer la lecture sans saisir son code une deuxième fois.

**Objectif** — Adapter la réaction de l’interface à la cause d’un échec de lecture.

**Départ** — Dans `Dashboard`, le bloc `catch` de la lecture efface systématiquement la session. Les vues d’erreur et le bouton « Réessayer » existent déjà. Les comptes `prof` et `visiteur` utilisent `atelier`. Travaillez sur la lecture de la liste uniquement.

1. Distinguez l’annulation volontaire, la session expirée (401), le refus d’accès (403) et la panne réseau.
2. Gardez une possibilité de déconnexion après un refus. Après une panne, permettez de relancer uniquement la lecture.
3. Ouvrez l’aperçu seul. Essayez `visiteur` puis déconnectez-vous. Dans les outils réseau, bloquez uniquement `/api/eleves`, laissez `/api/login` disponible et connectez-vous avec `prof`.

**Vérification** — Le visiteur doit voir « Accès refusé » et pouvoir se déconnecter. Le professeur doit voir « Réessayer ». Débloquez la requête et cliquez sur ce bouton. La liste réapparaît sans nouvelle connexion.

**À rendre** — Le traitement des erreurs et le résultat des deux parcours. Dans quel cas faut-il vraiment effacer le jeton ?

## Indices

1. Une requête annulée doit-elle déclencher une nouvelle vue ?
2. Quelle différence y a-t-il entre un statut HTTP de refus et une absence de réponse ?
