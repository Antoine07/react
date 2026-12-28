# Le labo React · CODA · 3ᵉ année

Ouvrir [index.html](index.html) dans un navigateur. Les supports, les QCM et les cinq compteurs utilisent des fichiers locaux. Le dossier peut être diffusé tel quel sur un hébergement statique. Conserver les sous-dossiers assets et exemples.

Chaque carte ouvre un chapitre. Utiliser les flèches du clavier, le sommaire ou la lecture continue. La touche F active le plein écran si le navigateur le permet. Les exercices comprennent les consignes, les scénarios de vérification et les indices. Le score de chaque QCM compte le premier essai et disparaît au rechargement.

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
| 1 | Que reçoit chaque carte ? | Dans [l’exercice 04](composants.html#5), changez le score d’Ada. Dans [les compteurs](etat.html#2), observez ensuite à qui appartient chaque état. |
| 2 | Que doit arrêter React quand on met le chronomètre en pause ? | Modifier le [chronomètre](guide-hooks.html#6) puis vérifier que le [compte à rebours](guide-hooks.html#7) reprend sans accélérer. |
| 3 | Quel nom doit rester si A répond après B ? | Reproduire le décalage [entre les deux groupes](api.html#4) et expliquer le rôle du nettoyage. |
| 4 | Après deux ajouts et un retrait, quelles données faut-il garder ? | Dans [le panier](patterns.html#4), calculer le total puis [modifier une quantité](patterns.html#5) en préservant les autres articles. |
| 5 | Comment prouver qu’une sixième validation est impossible dans l’interface ? | Comparer les tests [à quatre et à cinq validations](tests.html#6). |

Les [36 activités](ressources.html#exercices) se font indépendamment. Laissez le groupe chercher avant de proposer un indice. Les cinq QCM permettent de repérer les notions à reprendre.

## Utiliser le support et la sandbox

Ouvrez le support dans `docs`. Dans un terminal, ouvrez le dossier `sandbox-react` et lancez `docker compose up --build`. Chaque exercice du cours renvoie à la fiche de même numéro sur le port 5173. Les fiches du cours et de la sandbox sont issues du même énoncé. Tous les chemins se lisent depuis `sandbox-react`. Les exercices peuvent être ouverts directement par numéro. Pour travailler séparément avec Node.js 24 et npm, utilisez les [archives du cours](ressources.html).

Les corrigés des exercices sont conservés à part. Seule la sandbox étudiante est distribuée. Les QCM conservent leur retour pédagogique. L’API utilise des données fictives en mémoire. La [grille sur 20](soutenance.html#3) peut servir à évaluer le [projet fil rouge](projet.html).

## Approfondissements facultatifs après la soutenance

Ces deux chapitres sont indépendants et hors barème. L’exercice 29 du jour 4 peut servir d’introduction au cache juste avant le second chapitre.

- Pour découvrir un outil, choisissez une démonstration et demandez une prédiction avant chaque clic.
- Si le groupe sait déjà placer un état dans un parent, ouvrez [Zustand](zustand.html) et faites l’exercice 35 sur les favoris.
- Si le groupe distingue lecture et écriture asynchrones, ouvrez [TanStack Query](tanstack-query.html) et faites l’exercice 36 sur les groupes.
- Pour combiner les deux outils, terminez par le [défi de synthèse](tanstack-query.html#6).
