# Cours : déployer React et Express avec Docker Compose, Nginx et CORS

Objectif : repartir du projet JWT + Refresh Token + TanStack Router et comprendre une architecture à deux origines. Le fonctionnement JWT reste le même.

## 1. Architecture

```text
Navigateur
  |
  +-- http://localhost:8080  ----> Nginx : fichiers React (dist/)
  |
  +-- http://localhost:8081  ----> Nginx : reverse proxy
                                      |
                                      +-- http://api:3001 (Express)
                                          réseau privé de Docker
```

Deux services Docker : web (Nginx) et api (Express). Nginx écoute sur deux ports.
Le port 3001 n'est pas publié. Le nom api est résolu uniquement sur le réseau Docker.

Il ne faut pas écrire fetch('http://api:3001') dans React : React s'exécute dans le navigateur, qui ne connaît pas les noms internes Docker.

## 2. Origine et site : deux notions différentes

L'origine est définie par protocole, hôte et port.

| URL React | URL API | Même origine ? | Même site ? |
|---|---|---|---|
| http://localhost:8080 | http://localhost:8081 | Non | Oui |
| https://app.exemple.fr | https://api.exemple.fr | Non | Oui |
| https://exemple.fr/ | https://exemple.fr/api/ | Oui | Oui |

CORS s'intéresse aux origines. SameSite s'intéresse au site (notamment le schéma et le domaine enregistrable, pas le port).
Les cookies ne sont pas isolés par port. Dans l'exercice, path=/api limite leur envoi aux chemins API. Le chemin n'est pas une barrière de sécurité entre applications.

## 3. Docker Compose

```bash
docker compose up --build
```

Compose construit les images et lance les conteneurs sur un réseau commun.

Dans compose.yaml :
- build sélectionne le Dockerfile.
- environment configure le processus serveur.
- args transmet l'URL de l'API pendant la compilation Vite.
- ports publie les ports Nginx uniquement sur la boucle locale.
- depends_on impose l'ordre de démarrage, pas la disponibilité immédiate du serveur.

Ce projet n'introduit pas de script d'attente. Après le démarrage, ouvrir localhost:8080. Si l'API est encore indisponible, réessayer.

## 4. Dockerfile.api

L'image Node contient le runtime JavaScript. npm ci installe les versions du lockfile.
Express écoute sur 0.0.0.0 dans son conteneur : sinon Nginx, qui tourne dans un autre conteneur, ne peut pas le joindre.
Le service n'a pas de directive ports : il n'est pas directement publié sur la machine hôte.

## 5. Dockerfile.web

Deux étapes :
1. Node + Vite construisent des fichiers statiques (npm run build).
2. Nginx sert ces fichiers.

Le serveur de développement Vite ne tourne pas dans le conteneur final.
VITE_API_URL est intégrée dans le JavaScript à la compilation. Ce n'est pas un secret.

## 6. Nginx

Premier bloc server (port 8080) :

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

Nginx cherche le fichier. Si la route est /dashboard, il retourne index.html ; c'est TanStack Router qui affiche Dashboard.

Second bloc server (port 8081) :

```nginx
location /api/ {
    proxy_pass http://api:3001;
}
```

Nginx transmet la requête à Express. Pas de / final après 3001, afin de conserver le chemin /api/... de la requête.

Le navigateur voit deux origines même si Nginx est le même processus.

## 7. CORS côté Express

```javascript
app.use(cors({
  origin: 'http://localhost:8080',
  credentials: true
}))
```

Le middleware génère les en-têtes HTTP : Access-Control-Allow-Origin et Access-Control-Allow-Credentials.
Il doit être déclaré avant les routes, pour traiter aussi les demandes OPTIONS (preflight).

CORS permet au navigateur de savoir si le JavaScript de React peut accéder à la réponse de l'API. Ce n'est pas un mécanisme d'authentification ; l'API doit toujours vérifier les JWT.

Pour les POST, notre contrôle d'Origin est conservé. Un site non autorisé ne doit pas pouvoir provoquer une modification de session. Ne pas confondre le contrôle serveur et la décision CORS du navigateur.

### Preflight

Pour POST /api/login avec Content-Type: application/json, le navigateur envoie d'abord :

```http
OPTIONS /api/login
Origin: http://localhost:8080
Access-Control-Request-Method: POST
Access-Control-Request-Headers: content-type
```

L'API répond avec ses permissions CORS. Si elles sont satisfaisantes, le navigateur envoie le véritable POST.

## 8. Cookies côté React

```javascript
export function apiFetch(path, options = {}) {
  return fetch(API_URL + path, {
    ...options,
    credentials: 'include'
  })
}
```

Sans credentials: 'include', fetch n'envoie pas les cookies aux autres origines et ne prend pas en compte Set-Cookie dans ces réponses.
Cette fonction centralise l'URL et credentials pour chaque appel, y compris login, refresh et logout.

CookieOptions côté Express :
- httpOnly : inaccessible à JavaScript.
- sameSite: 'strict' : compatible avec les deux ports localhost HTTP, qui sont du même site.
- secure : false pour HTTP local, true avec HTTPS.
- path: '/api' : limite les chemins d'envoi.

Aucun Domain n'est configuré. En production sur api.exemple.fr, le cookie est propre à cet hôte.

## 9. L'authentification reste inchangée

Login : vérifie les identifiants fictifs. createAccessToken(email) signe un JWT de 30 secondes sans connaître Express. La route crée également un Refresh Token aléatoire valable 7 jours, mémorisé dans une Map. Elle transmet les deux cookies.

requireAuth : vérifie le JWT pour /api/me et /api/private. Si invalide, répond 401.

Refresh : retrouve la session grâce au cookie refresh_token, vérifie son expiration et signe uniquement un nouvel Access Token.

Client : requestWithRefresh tente l'appel privé, demande un renouvellement sur 401, puis rejoue la requête une seule fois.

TanStack Router : beforeLoad appelle /api/me via requestWithRefresh. Si l'authentification échoue, redirection vers /login. Une panne API n'est pas une déconnexion.

Logout : efface les cookies et supprime la session de la Map.

## 10. TP : provoquer et résoudre un problème CORS

1. Lancer Docker Compose et se connecter.
2. Observer OPTIONS puis POST /api/login dans Réseau.
3. Observer Origin et Access-Control-Allow-Origin.
4. Attendre 31 secondes, cliquer sur Lire les données privées.
5. Observer la séquence 401, 200, 200.
6. Modifier temporairement origin dans la configuration CORS du serveur en une autre origine, reconstruire avec docker compose up --build. Constater dans la console que fetch ne peut plus lire la réponse. Restaurer la configuration.
7. Retirer temporairement credentials: 'include' de apiFetch, reconstruire le frontend. Constater que les cookies ne sont plus utilisables pour cette requête inter-origines. Avec une session déjà ouverte, la réponse privée est 401. Restaurer ensuite la ligne.

Les manipulations 6 et 7 sont des exercices locaux, pas des réglages de production.

## 11. Comparaison avec le même domaine et le même port

Dans la première architecture du cours, Nginx sert React et /api sur la même origine. Ici, on choisit deux origines pour étudier CORS.
Pour revenir à une seule origine :
- déplacer ou copier location /api/ dans le bloc Nginx du port 8080 ;
- mettre VITE_API_URL à "" dans les arguments de build de compose.yaml ;
- garder FRONTEND_ORIGIN à http://localhost:8080 pour la vérification d'Origin ;
- retirer éventuellement le middleware CORS (plus nécessaire pour ce frontend) ;
- reconstruire docker compose up --build. Le navigateur appelle alors /api/... sur 8080.

## 12. Sur un VPS réel

Ce ZIP reste une démonstration locale, pas une configuration Internet prête à déployer.
La logique peut être transposée à deux blocs Nginx server_name (app.exemple.fr et api.exemple.fr sur 443), avec DNS et certificats HTTPS.
Adapter VITE_API_URL et FRONTEND_ORIGIN à leurs véritables URL HTTPS, activer COOKIE_SECURE=true et configurer Nginx/TLS avant toute exposition.
Conserver uniquement le reverse proxy comme porte d'entrée publique. Aucun port Express public.
Durcir l'authentification : mots de passe hachés, clés de signature durables, stockage de Refresh Tokens protégé et persistant, rotation et révocation, contrôles d'accès, limitations et journalisation.
