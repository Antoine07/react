# Exercice 23 · Conserver la session pendant une panne réseau

Fichier de travail · `exercices/23/App.jsx`

Corrigez la lecture de la liste. Une panne réseau doit permettre de réessayer sans se reconnecter.

- Une session expirée renvoie à la connexion avec un message.
- Un visiteur voit « Accès refusé » et peut se déconnecter.
- Une requête annulée ne doit déclencher ni erreur ni déconnexion.

**Essai** — Bloquez uniquement `/api/eleves` dans les outils réseau avant de vous connecter avec `prof` et le code fictif `atelier`. Débloquez la requête et cliquez sur « Réessayer ». La liste doit apparaître. Testez aussi le compte `visiteur` avec le même code.
