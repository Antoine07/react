# JWT + Refresh Token + TanStack Router + Docker Compose + CORS

Suite du projet minimaliste précédent. Deux conteneurs, deux origines, un seul ordinateur. Aucun stockage SQL, aucun script d'attente.

## Lancer

Prérequis : Docker Desktop (ou Docker Engine avec le plugin Compose) démarré.
Node n'est pas nécessaire sur la machine hôte.

```bash
docker compose up --build
```

Ouvrir **http://localhost:8080** (utiliser localhost, pas 127.0.0.1).

Compte de démonstration : `demo@example.com` / `Demo123456!`.

- React : http://localhost:8080
- API publique via Nginx : http://localhost:8081/api/public
- Express : port 3001, interne au réseau Docker (non publié).

Les ports 8080 et 8081 doivent être libres. Arrêter avec Ctrl+C puis `docker compose down`.

## Observer CORS et le renouvellement

1. Dans les outils de développement du navigateur, ouvrir Network / Réseau (conserver le journal).
2. Accéder au Dashboard sans connexion : redirection vers Login.
3. Se connecter : observer OPTIONS /api/login (204) puis POST /api/login (200). Le JSON déclenche le preflight CORS.
4. Attendre plus de 30 secondes, cliquer sur Lire les données privées.
5. Observer GET /api/private (401), POST /api/refresh (200), GET /api/private (200).
6. Se déconnecter et rouvrir Dashboard : accès refusé.

Dans les réponses API, rechercher Access-Control-Allow-Origin: http://localhost:8080 et Access-Control-Allow-Credentials: true.
Les cookies HttpOnly sont visibles dans les outils du navigateur, pas dans document.cookie.

**Attention :** les cookies ne sont pas isolés par port. Les deux origines localhost forment le même site HTTP. Les cookies ont ici path=/api pour ne pas accompagner les requêtes vers les fichiers statiques. En production, utiliser des sous-domaines HTTPS, garder des cookies propres à l'hôte de l'API (pas de Domain partagé) et activer Secure.

## Les fichiers

- compose.yaml : lance les deux services et publie les deux ports Nginx.
- Dockerfile.api : installe les dépendances et démarre Express.
- Dockerfile.web : compile React puis copie dist/ dans Nginx.
- nginx.conf : deux serveurs virtuels, selon le port d'entrée.
- server.js : CORS, contrôle Origin, authentification, cookies.
- src/client.js : apiFetch et renouvellement JWT.
- src/main.jsx : routes et composants React.
- COURS.md : cours avec explications et manipulations.

## Facultatif : sans Docker

```bash
npm install
npm run dev
```

Ouvrir http://localhost:5174. Le navigateur appelle directement http://localhost:3001, avec CORS, sans proxy Vite.

## Limites

Exercice HTTP strictement local, non exposé au réseau par défaut. Compte fictif et Refresh Tokens en mémoire, sans rotation ni gestion de requêtes simultanées. Ne pas exposer tel quel sur Internet. Pour un vrai déploiement, prévoir HTTPS, stockage persistant et protégé, mots de passe hachés, secrets durables, contrôle des tentatives et révocation/rotation.
