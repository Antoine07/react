# Cours — Introduire le Refresh Token dans React et TanStack Router

## Objectif

On part exactement de l'application précédente : login Express, JWT dans un cookie HttpOnly, endpoint /api/me, route publique et dashboard protégé par beforeLoad dans TanStack Router.

On conserve l'architecture et on ajoute uniquement un moyen de renouveler un JWT expiré, sans redemander les identifiants.

Pas de SQL, de Docker, de gestion de requêtes concurrentes ni de rotation du refresh dans cette première étape.

## 1. Le problème

À la connexion, nous créons un JWT signé qui a une durée de vie limitée. Express vérifie la signature et l'expiration à chaque appel de /api/me ou /api/private.

Dès que le JWT expire, requireAuth renvoie 401. Avant, l'utilisateur devait se reconnecter.

La solution consiste à avoir deux jetons.

| Jeton | Access Token | Refresh Token |
|---|---|---|
| Nature | JWT signé | Secret aléatoire opaque |
| Durée du TP | 30 secondes | 7 jours maximum |
| Cookie | token | refresh_token |
| Rôle | Accéder aux ressources privées | Obtenir un nouvel Access Token |
| Vérification | Signature et expiration JWT | Recherche du jeton en mémoire serveur + expiration |

La durée de 30 secondes sert uniquement à observer facilement le mécanisme.

## 2. Séparer les responsabilités

Dans server.js, la fonction suivante crée un JWT et retourne sa valeur. Elle n'utilise ni req ni res.

```js
function createAccessToken(email) {
  return new SignJWT({})
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(email)
    .setExpirationTime(ACCESS_SECONDS + 's')
    .sign(secret)
}
```

.sign() retourne une Promise, d'où l'utilisation de await dans les endpoints.

L'endpoint récupère la valeur puis prend en charge la réponse HTTP :

```js
const token = await createAccessToken(email)

res.cookie('token', token, {
  ...cookieOptions,
  maxAge: ACCESS_SECONDS * 1000
})
```

Créer le JWT et envoyer un cookie sont deux responsabilités distinctes. La fonction de signature reste indépendante d'Express.

Un cookie HttpOnly n'est pas lisible directement depuis JavaScript. Le navigateur stocke le cookie renvoyé dans Set-Cookie et l'envoie automatiquement lorsqu'une requête correspond à ses conditions (ici, même origine via le proxy Vite).

## 3. Mémoriser le Refresh Token côté serveur

On commence par une simple Map :

```js
const refreshTokens = new Map()
```

Lorsqu'un utilisateur s'authentifie, on fabrique un identifiant aléatoire difficile à deviner :

```js
const refreshToken = randomBytes(32).toString('hex')
```

On l'utilise comme clé de la Map pour mémoriser le profil et l'expiration :

```js
refreshTokens.set(refreshToken, {
  email,
  expiresAt: Date.now() + REFRESH_MS
})
```

Map.set() enregistre la donnée. Map.get() la retrouve. Map.delete() la supprime.

Le Refresh Token n'est PAS un JWT dans cet exemple. C'est uniquement une clé aléatoire qui permet au serveur de retrouver la session.

## 4. Login : deux cookies au lieu d'un

Après vérification des identifiants, le serveur signe l'Access Token et crée le Refresh Token. Puis il renvoie deux en-têtes Set-Cookie :

```js
res.cookie('token', token, {
  ...cookieOptions,
  maxAge: ACCESS_SECONDS * 1000
})

res.cookie('refresh_token', refreshToken, {
  ...cookieOptions,
  maxAge: REFRESH_MS
})
```

React reçoit toujours uniquement le message JSON. Aucun JWT et aucun Refresh Token ne sont stockés dans useState ou localStorage.

## 5. requireAuth reste identique

```js
async function requireAuth(req, res, next) {
  try {
    const token = req.cookies.token
    const { payload } = await jwtVerify(token, secret, {
      algorithms: ['HS256'],
      requiredClaims: ['sub', 'exp']
    })
    req.user = payload.sub
    next()
  } catch {
    res.status(401).json({ message: 'Connexion nécessaire' })
  }
}
```

Cette fonction vérifie uniquement l'Access Token, pas le Refresh Token. Elle ne change pas par rapport à l'étape précédente.

## 6. Le nouvel endpoint POST /api/refresh

```js
app.post('/api/refresh', async (req, res) => {
  const refreshToken = req.cookies.refresh_token
  const session = refreshTokens.get(refreshToken)

  if (!session || session.expiresAt <= Date.now()) {
    refreshTokens.delete(refreshToken)
    return res.status(401).json({
      message: 'Veuillez vous reconnecter'
    })
  }

  const token = await createAccessToken(session.email)

  res.cookie('token', token, {
    ...cookieOptions,
    maxAge: ACCESS_SECONDS * 1000
  })

  res.json({ message: 'JWT renouvelé' })
})
```

Étapes :
1. Récupérer le Refresh Token envoyé par le navigateur.
2. Vérifier qu'il correspond à une session encore valide en mémoire.
3. Générer un nouveau JWT.
4. Retourner le nouveau cookie token.

Pourquoi aucun requireAuth ici ? Parce que le JWT peut déjà être expiré. La preuve attendue sur cet endpoint est le Refresh Token.

Dans cette version, le Refresh Token ne tourne pas et sa date d'expiration initiale n'est pas prolongée.

## 7. Le client : l'automatisation est une fonction autour de fetch

Dans src/client.js :

```js
export async function requestWithRefresh(url, options = {}) {
  const response = await fetch(url, options)

  if (response.status !== 401) return response

  const refresh = await fetch('/api/refresh', { method: 'POST' })

  if (refresh.status === 401) return response
  if (!refresh.ok) throw new Error('Renouvellement impossible')

  return fetch(url, options)
}
```

Cette fonction ne lit jamais les cookies. Elle pilote uniquement les appels réseau.

```text
GET /api/private
   |
   |-- 200 : résultat immédiatement
   |
   '-- 401 : POST /api/refresh
                 |
                 |-- 401 : échec, connexion nécessaire
                 |
                 '-- 200 + nouveau cookie
                         |
                         '-- GET /api/private à nouveau
```

Il n'y a pas de setInterval ni de useEffect. Aucun renouvellement en arrière-plan : c'est la prochaine demande de données privées qui déclenche la procédure.

On ne relance la requête initiale qu'une seule fois. La fonction est utilisée pour les ressources privées, pas pour login/logout.

## 8. TanStack Router : une seule modification

Auparavant :

```js
const response = await fetch('/api/me')
```

Maintenant :

```js
const response = await requestWithRefresh('/api/me')
```

La garde complète :

```jsx
beforeLoad: async () => {
  const response = await requestWithRefresh('/api/me')

  if (response.status === 401) {
    throw redirect({ to: '/login', replace: true })
  }

  if (!response.ok) {
    throw new Error('Impossible de vérifier la connexion')
  }

  const { email } = await response.json()
  return { email }
}
```

Si le Refresh Token fonctionne, beforeLoad reçoit finalement 200 et affiche le dashboard. Si le renouvellement échoue, avant de charger le dashboard, le routeur redirige vers login.

Même après le chargement du dashboard, l'endpoint /api/private conserve son middleware requireAuth. Le bouton de lecture utilise aussi requestWithRefresh, car le JWT peut expirer pendant que la page reste affichée.

## 9. Déconnexion

```js
app.post('/api/logout', (req, res) => {
  refreshTokens.delete(req.cookies.refresh_token)
  res.clearCookie('token', cookieOptions)
  res.clearCookie('refresh_token', cookieOptions)
  res.json({ message: 'Déconnexion réussie' })
})
```

La Map ne contient plus le Refresh Token. Il ne peut donc plus produire de nouveau JWT. Le navigateur efface également les deux cookies. Un JWT précédemment copié reste néanmoins valide jusqu'à son expiration.

## 10. TP — observer les trois requêtes

1. Lancer npm install puis npm run dev.
2. Ouvrir http://localhost:5174.
3. Tester le dashboard sans connexion.
4. S'authentifier avec demo@example.com / Demo123456!.
5. Dans DevTools, ouvrir Network. Activer Preserve log si souhaité.
6. Cliquer sur Lire les données privées immédiatement : 200.
7. Attendre plus de 30 secondes, puis relire les données privées.
8. Constater les requêtes 401 → 200 → 200.
9. Dans l'onglet Application / Storage, supprimer seulement le cookie token : le prochain appel privé renouvelle automatiquement le JWT.
10. Supprimer ensuite les deux cookies, puis cliquer sur Lire les données privées : retour sur /login.

## 11. Questions de compréhension

1. Pourquoi le Refresh Token n'est-il pas un JWT dans notre exemple ?
2. Pourquoi le middleware requireAuth ne vérifie-t-il pas le Refresh Token ?
3. Qu'est-ce qui déclenche exactement POST /api/refresh ?
4. Pourquoi la fonction createAccessToken ne reçoit-elle pas res ?
5. Pourquoi la garde beforeLoad ne suffit-elle pas à sécuriser les données de l'API ?
6. Que se passe-t-il si le serveur est redémarré ?

## 12. Étape suivante, seulement après compréhension du mécanisme

Remplacer la mémoire Map par une base persistante, stocker seulement un hash du Refresh Token, effectuer sa rotation et traiter la concurrence entre plusieurs requêtes, ajouter HTTPS et cookies Secure, hacher les mots de passe, protéger la clé de signature et prévoir une véritable stratégie de révocation des Access Tokens.

Le projet actuel reste volontairement une démonstration locale, pas une implémentation de production.
