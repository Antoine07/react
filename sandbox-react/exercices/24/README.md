# Atelier 24 · Enregistrer une validation sur le serveur

Fichier de travail · `exercices/24/App.jsx`

Faites persister les points après déconnexion. Chaque clic doit envoyer une seule requête `POST /api/eleves/:id/validation` avec le jeton. L’API renvoie la fiche actualisée.

Bloquez les clics pendant l’envoi. Si la réponse se perd, proposez de relire la liste avant une nouvelle validation.

**Essai** — Connectez-vous avec `prof` et le code fictif `atelier`. Validez un point sous le plafond de 5 puis reconnectez-vous. La carte, la fiche et le total doivent refléter ce point. Le compte `visiteur` ne doit voir aucun score. Si les deux scores sont à 5, `docker compose restart sandbox` réinitialise les données fictives et ferme les sessions.
