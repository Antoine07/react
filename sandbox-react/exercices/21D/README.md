# Exercice 21D · Rester connecté après l’expiration du JWT

Fichier de travail · `exercices/21D/client.js`

Le tableau de bord perd l’accès aux données après 30 secondes. Faites en sorte que Camille puisse encore lire ses données et actualiser la page sans ressaisir son mot de passe.

L’API accepte `POST /api/refresh`. Si le renouvellement est refusé, le formulaire de connexion doit réapparaître. En cas de panne, affichez l’erreur prévue par l’application.

**Essai** — Connectez-vous avec `demo@example.com` et `Demo123456!`. Attendez plus de 30 secondes, puis cliquez sur « Lire les données privées ». Vérifiez que la lecture réussit après une seule tentative de renouvellement. Déconnectez-vous et rouvrez le tableau de bord.
