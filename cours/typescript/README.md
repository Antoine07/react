# TypeScript appliqué à React · Guide formateur

Cette journée vient **après le parcours React**. Le groupe connaît déjà les fonctions JavaScript, les composants, les Hooks, les formulaires et les appels HTTP. Le projet de fin reprend la connexion du tableau de bord. Au besoin, reprendre la séquence de renouvellement dans [le cours JWT](../../docs/jwt-refresh.html#2).

[Ouvrir le support](../../docs/typescript/index.html) · [Retrouver un exercice](../../docs/typescript/index.html#exercices)

## Une journée de sept heures

Ces repères comprennent les exercices et la mise en commun. Ils restent réservés au formateur.

| Bloc | Durée | Animation et critère de passage |
|---|---|---|
| 01 à 04 · Les bases | 2 h | Faire prédire le résultat de 10 + "20". Demander de repérer une erreur de type et une erreur de logique. Le groupe sait décrire un objet, reconnaître une valeur absente et distinguer trois états. |
| 05 à 07 · React | 2 h | Partir d’un composant fonctionnel. Faire nommer les données reçues et ce qui remonte au parent. Vérifier le focus après effacement et une saisie invalide. |
| 08 et 09 · Données | 1 h 15 | Comparer deux appels à la même fonction générique. Faire échouer une réponse de statut 200 dont le contenu est incorrect. |
| 10 · Migration et QCM | 1 h 45 | Prévoir une mise en commun sur les erreurs du compilateur puis garder la fin du bloc pour les douze questions du QCM. |

Si les génériques ralentissent le groupe, revenir à `useState<Book | null>` et garder `keyof` pour la suite. Les six compléments 11 à 16 sont facultatifs, hors des sept heures.

## Conduire la migration

Faire tester la version JavaScript avant le renommage. Le projet de départ est déjà relié à Express. Le client et le routeur se trouvent dans `exercices/10`. Une fois les deux fichiers migrés, vérifier que les imports et le script HTML ciblent les bons fichiers. L’option `allowJs` permet une migration progressive. Une vérification sans erreur ne garantit donc pas que tous les fichiers ont été migrés.

- Vérifier les types des identifiants, des événements et des réponses HTTP.
- Contrôler que l’e-mail provient d’une réponse validée par Zod.
- Tester l’entrée directe, le rechargement du profil après expiration, la déconnexion et une indisponibilité de l’API.
- Demander pourquoi la protection du routage ne dispense pas de contrôler chaque requête sur le serveur.

## Maintenance

Les sources Markdown sont dans ce dossier. Le catalogue `sandbox-typescript/activities.json` fournit les consignes et les essais au cours et à l’espace de travail. Synchroniser les README correspondants après modification. Les illustrations utilisent les directives `@flow` et `@branches`.

Depuis `cours`, `node build.cjs` génère les pages statiques des deux parcours. `python3 typescript/pack.py` reconstitue uniquement l’archive étudiante à partir des fichiers de départ. Le build complet `npm run build` inclut cette étape. `npm test` vérifie les liens et la structure. Les feuilles de style et le lecteur partagés sont dans `docs/assets`. Distribuer le dossier `docs` complet.

Utiliser une copie de départ pour produire l’archive. Le dossier privé des corrections est extérieur au dépôt.
