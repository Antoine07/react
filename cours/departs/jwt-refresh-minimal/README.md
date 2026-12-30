# JWT + Refresh Token + TanStack Router, version minimale

Suite de jwt-tanstack-minimal. On garde le même serveur Express, le même proxy Vite et les mêmes routes React. On ajoute un Refresh Token sans base de données.

## Installer et lancer

Node.js 24 LTS recommandé.

```bash
npm install
npm run dev
```

Ouvrir http://localhost:5174. API : port 3001.

Arrêter les anciens projets si leurs serveurs utilisent les ports 5174 ou 3001.
Compte fictif : **demo@example.com / Demo123456!**

Pas de script wait-api.js : concurrently lance l'API et Vite en parallèle. Si l'API n'est pas encore prête, revenir à l'accueil et réessayer.

## Les fichiers essentiels

- server.js : JWT, Map des Refresh Tokens, cookies, endpoints.
- src/client.js : fonction requestWithRefresh encapsulant fetch.
- src/main.jsx : composants et TanStack Router.
- COURS.md : support de cours détaillé, explications et manipulations.
- vite.config.js : proxy /api vers Express.

## Test du renouvellement

1. Ouvrir /dashboard sans connexion : redirection vers /login.
2. Se connecter.
3. Ouvrir l'onglet Réseau (Network) des outils de développement du navigateur.
4. Attendre **plus de 30 secondes** sans demander de données privées.
5. Cliquer sur Lire les données privées.
6. Observer GET /api/private (401), POST /api/refresh (200), GET /api/private (200).
7. Actualiser le dashboard : beforeLoad vérifie l'identité, avec renouvellement si nécessaire.
8. Se déconnecter et essayer d'ouvrir /dashboard : retour à la connexion.

Le JWT (cookie token) expire après 30 secondes ; le Refresh Token (cookie refresh_token) reste valide pendant 7 jours maximum ou jusqu'à la déconnexion/redémarrage du serveur.

## Limites

Démonstration locale, pas une solution de production. Les Refresh Tokens sont mémorisés dans une Map sans rotation ni synchronisation entre requêtes concurrentes. Les mots de passe de démonstration sont en clair. La déconnexion retire les deux cookies et invalide le Refresh Token, mais un Access Token copié reste valable jusqu'à son expiration. Un vrai système nécessite notamment HTTPS, cookies Secure, mots de passe hachés, stockage protégé et persistant des Refresh Tokens et stratégie de rotation/révocation.
