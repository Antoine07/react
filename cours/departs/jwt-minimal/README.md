# JWT minimal : API publique et API privée

Exemple volontairement réduit à deux fichiers de code applicatif : server.js et src/main.jsx.

Sans base de données, sans routeur React, sans refresh token, sans service client ni hachage du compte de démonstration. Uniquement pour comprendre le mécanisme JWT en local.

## Lancement

Node.js 24 LTS recommandé.

```bash
npm install
npm run dev
```

Ouvrir http://localhost:5174 (et non 127.0.0.1).

Identifiants : **demo@example.com / Demo123456!**

## Test manuel

1. Cliquer sur Public : 200.
2. Cliquer sur Privé avant connexion : 401.
3. Saisir le mot de passe puis Se connecter : 200.
4. Cliquer sur Privé : 200 avec l'adresse e-mail.
5. Se déconnecter puis cliquer sur Privé : 401.

Le navigateur gère le cookie HttpOnly. Aucun JWT ne circule dans les objets React.
Le proxy Vite garde les deux serveurs séparés, tout en permettant les requêtes same-origin.

Le JWT expire après quinze minutes ; une nouvelle connexion est nécessaire.
Cette démonstration HTTP locale utilise un compte fictif en clair et une clé aléatoire à chaque démarrage. Ne pas l'exposer publiquement. La déconnexion efface le cookie, mais un JWT volé reste utilisable jusqu'à son expiration.
