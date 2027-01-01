# Le labo React · CODA · 3ᵉ année

Ouvrir [index.html](index.html) dans un navigateur. Les supports, les QCM et les cinq compteurs utilisent des fichiers locaux. Le dossier peut être diffusé tel quel sur un hébergement statique. Conserver les sous-dossiers assets et exemples.

Tous les composants sont définis par des fonctions. Chaque carte ouvre un chapitre. Utiliser les flèches du clavier, le sommaire ou la lecture continue. La touche F active le plein écran si le navigateur le permet. Les exercices comprennent les consignes et les scénarios de vérification. Le score de chaque QCM compte le premier essai et disparaît au rechargement.

Les [schémas interactifs](ressources.html#1) illustrent les notions avant les manipulations. Les commandes changent uniquement le schéma affiché. Les exemples de code en dessous se testent séparément.

## Animation du jour 1

| Étape | Question avant la démonstration |
|---|---|
| [DOM](dom.html) | Quelle instruction modifie réellement le texte ? |
| [React dans un fichier HTML](react-html.html) | Que décrit createElement ? |
| [JSX](jsx.html) | Qu’exécute le navigateur après transformation ? |
| [Composants](composants.html) | Pourquoi les deux étudiants avancent-ils ensemble ? |
| [Réactivité](etat.html) | Que conserve React entre deux rendus ? |
| [Vite](vite.html) | Comment retrouver le compteur dans les modules ? |
| [Dashboard](dashboard.html) | Qui possède la progression quand deux vues la lisent ? |

Commencez par [le champ masqué](etat.html#1). Avant le premier clic, demandez ce qui doit changer dans le champ et sur le bouton. Après le clic, faites nommer la seule valeur qui suffit pour retrouver les deux affichages.

## Adapter le parcours au niveau du groupe

Commencez par une prédiction individuelle, puis faites manipuler l’exemple en binôme. Demandez à l’étudiant qui tient le clavier d’expliquer le résultat avant que son binôme change une ligne. Pour vérifier le transfert, choisissez un exercice qui pose le même problème dans une autre situation.

| Jour | Question à poser | Vérification |
|---|---|---|
| 1 | Que se passe-t-il quand une prop manque ? | Retirez un prix dans [le menu](composants.html#4). Dans [l’exercice 04](composants.html#5), ajoutez une signature au second article. |
| 2 | Que doit arrêter React quand on met le chronomètre en pause ? | Modifier le [chronomètre](guide-hooks.html#9) puis vérifier que le [compte à rebours](guide-hooks.html#10) reprend sans accélérer. |
| 3 | Quel titre reste visible si le premier article arrive en dernier ? | Reproduire le décalage [entre les deux articles](api.html#4) et expliquer le rôle du nettoyage. |
| 4 | Après deux ajouts et un retrait, quelles données faut-il garder ? | Dans [le panier](patterns.html#6), calculer le total puis [modifier une quantité](patterns.html#7) en préservant les autres articles. |
| 5 | Comment prouver qu’une sixième validation est impossible dans l’interface ? | Comparer les tests [à quatre et à cinq validations](tests.html#6). |

Les [49 activités](ressources.html#exercices) se font indépendamment. Laissez le groupe chercher avant de proposer un indice. Les cinq QCM permettent de repérer les notions à reprendre.

## Jour 3 · Navigation et authentification

Commencez par [TanStack Router](intro-tanstack-router.html). Faites ouvrir une fiche par son adresse avant d’introduire [le chargement des articles](api.html), [le retour à la liste](recherche.html) et [le contexte](contexte.html). Les filtres d’URL et TanStack Query restent facultatifs.

1. [Mini-blog de voyage](mini-blog.html) · Exercice 21A.
2. [JWT et cookie HttpOnly](jwt.html) · Exercice 21B.
3. [JWT et navigation privée](jwt-tanstack-router.html) · Exercice 21C.
4. [Renouveler le JWT](jwt-refresh.html) · Exercice 21D.
5. [Complément sur les cookies et CORS](jwt-cors.html) · Exercice 21E.

Les cinq [projets commentés](ressources.html#2) se téléchargent séparément. La suite sur les droits de la promotion utilise un autre mécanisme de transport du jeton.

## Utiliser le support et la sandbox

La carte [Installation](index.html#installation) présente l’environnement de travail. Les exercices portent les mêmes numéros dans le cours et dans la sandbox.

Les corrigés des exercices sont conservés à part. Seule la sandbox étudiante est distribuée. Les QCM conservent leur retour pédagogique. L’API utilise des données fictives en mémoire. La [grille sur 20](soutenance.html#3) peut servir à évaluer le [projet fil rouge](projet.html).

## Approfondissements facultatifs après la soutenance

Les six chapitres sont hors barème. L’exercice 29 du jour 4 peut servir d’introduction au cache avant TanStack Query.

- Pour découvrir un outil, choisissez une démonstration et demandez une prédiction avant chaque clic.
- Si le groupe sait déjà placer un état dans un parent, ouvrez [Zustand](zustand.html) et faites l’exercice 35 sur les favoris.
- Si le groupe distingue lecture et écriture asynchrones, ouvrez [TanStack Query](tanstack-query.html) et faites l’exercice 36 sur les groupes.
- Pour combiner les deux outils, terminez par le [défi de synthèse](tanstack-query.html#6).
- [TanStack Router](tanstack-router.html) aborde les adresses partageables, puis la lecture d’un catalogue avec Query.
- [Le tableau de bord sécurisé](dashboard-securise.html) reprend les rôles du jour 3 et introduit les routes parentes protégées. Les exercices 39 à 41 fournissent le formulaire de connexion.
- Pour introduire le [rendu côté serveur](ssr.html), comparez le HTML reçu par le navigateur, puis testez le [compteur avant et après hydratation](ssr.html#2).
- Terminez par [Déployer React et Express sur Vercel](deploiement.html). Les cinq ateliers utilisent un dépôt personnel et deux projets Vercel. Vérifiez [le routage de l’API](deploiement.html#10) puis [la session après redéploiement](deploiement.html#14). Le [complément JWT](exemples/vercel-jwt.zip) ne contient aucun secret.

## Après les cinq jours de React

[TypeScript appliqué à React](typescript/index.html) · Journée autonome avec dix chapitres, un QCM et six approfondissements. La sandbox TypeScript est indépendante de la sandbox React.
