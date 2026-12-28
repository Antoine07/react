# Exercice 29 · Vérifier quand la liste est relue

Fichier de travail · `exercices/29/Cache.jsx`

Une billetterie permet de masquer la liste des inscrits. Quand l’agent la rouvre, faut-il demander une nouvelle liste au serveur ?

**Objectif** — Observer comment TanStack Query traite la fraîcheur d’une donnée et l’actualisation manuelle.

**Départ** — `Cache.jsx` simule une lecture réseau. « Lecture n° » compte les appels terminés. Le délai `staleTime` est exprimé en millisecondes. Attendez la fin de chaque actualisation pour noter le numéro.

1. Remplacez `60000` par `3000` et rechargez l’aperçu. Dès que la liste apparaît, masquez-la puis réaffichez-la immédiatement.
2. Masquez-la de nouveau pendant au moins quatre secondes avant de la réafficher.
3. Laissez la liste visible quatre secondes sans intervenir, puis cliquez sur « Actualiser ».

**Vérification** — Relevez le numéro à l’ouverture, après chaque retour, après l’attente sans clic et après l’actualisation. Le retour immédiat doit conserver le premier numéro. Le bouton doit provoquer une lecture supplémentaire.

**À rendre** — Un tableau des cinq observations. Le seul écoulement du délai provoque-t-il une requête ?

## Indices

1. À quel moment la liste réapparaît-elle dans la page ?
2. Un ancien résultat peut rester visible pendant une nouvelle lecture.
