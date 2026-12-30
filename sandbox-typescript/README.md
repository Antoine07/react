# Le labo TypeScript · B3

Dans ce dossier, lancez `docker compose up --build` puis ouvrez [les exercices](http://localhost:5180). Arrêtez avec `docker compose down`. En local sans Docker, utilisez Node 24, `npm ci` puis `npm run dev`.

## Travailler

- Les consignes se trouvent dans le navigateur et dans chaque README. Modifiez le fichier de l’exercice sélectionné. Les modules `main.ts` renvoient le résultat affiché. Les composants `App.tsx` s’affichent directement.
- Vérifiez les types avec `docker compose exec sandbox npm run typecheck` depuis un deuxième terminal. Le contrôle porte sur l’ensemble des fichiers TypeScript. Un aperçu Vite peut fonctionner malgré une erreur de type. Pour obtenir les outils de l’éditeur sur l’hôte, utilisez aussi `npm ci` si nécessaire.
- Dans le projet 10, ouvrez le tableau de bord dans son propre onglet pour tester le rechargement. Les chemins du routeur ont pour préfixe `/exercices/10`. Gardez cette base lors de la migration et actualisez le script dans `index.html` après renommage. Le serveur Express de développement gère les cookies et les réponses HTTP. Le JWT expire après 30 secondes. Les sessions sont fictives et disparaissent au redémarrage.
- L’exercice 16 s’exécute côté serveur. Un changement du module de route relance Vite. Les liens de l’aperçu affichent les réponses. Les statuts sont visibles dans l’onglet Réseau.

Ces exercices utilisent une API locale et un compte de démonstration. Ne déployez pas cet environnement publiquement. `npm run build` vérifie les types avant la compilation. `npm run preview` sert la version compilée avec l’API de démonstration.
