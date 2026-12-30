# Exercice 21E · Corriger un appel entre deux origines

Fichier de travail · `exercices/21E/reponses.md`

La page `http://localhost:8080/dashboard` doit lire une ressource privée à l’aide d’un cookie. L’appel échoue. Corrigez les deux extraits et indiquez l’origine de chaque serveur ainsi que le chemin demandé.

```js
// React
fetch('http://localhost:8081/api/private')

// Express
app.use(cors({ origin: 'http://localhost:8081/api/private' }))
```

**Critère de réussite** — Expliquez aussi si votre configuration doit changer pour lire `http://localhost:8081/api/me`.
