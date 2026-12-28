# Deux autocritiques du cours React

## 1. Cohérence technique

**Ce que j’avais manqué.** La consigne du jalon 2 proposait de donner la liste filtrée à la vue qui calcule aussi le total. En cherchant Lin, on pouvait donc faire disparaître les deux validations d’Ada du bilan. Un autre défaut pouvait passer inaperçu avec des tests verts. Le bouton de connexion et son test avaient reçu le même libellé partiellement traduit.

**Ce que j’ai corrigé.** La vue reçoit maintenant la promotion complète. Elle utilise `students` pour le bilan et `visibleStudents` pour les cartes. J’ai relu les textes visibles séparément des identifiants, synchronisé les exemples et les archives, puis ajouté des contrôles sur le filtre, le focus, le titre de l’onglet et une réponse perdue après validation.

**Preuves et limite.** Le [test du parcours](dashboard/src/dashboard.test.jsx) vérifie que la recherche peut rendre la liste vide sans effacer le bilan. Les 11 tests du projet passent. Les quatre projets Vite extraits des archives compilent avec les dépendances disponibles localement. Les cas de panne du navigateur s’appuient sur un réseau simulé. Ils ne reproduisent pas tous les délais d’une connexion réelle.

## 2. Progression pédagogique

**Ce que j’avais sous-estimé.** Présenter les 19 Hooks au même niveau dès le départ pouvait laisser penser qu’il fallait tous les maîtriser pour démarrer. Sur petit écran, certains noms se coupaient en plusieurs morceaux. Enfin, la consigne « éviter un état dérivé » ne montrait pas comment repérer le problème.

**Ce que j’ai corrigé.** Le [guide du jour 2](../docs/guide-hooks.html) part d’une recherche et distingue la saisie, le calcul, le focus et la synchronisation du titre. Dans la [démo](../docs/guide-hooks.html#2), l’étudiant peut remplacer `students.reduce` par `visibleStudents.reduce`, observer la panne, expliquer sa cause et rétablir le comportement attendu. Les fiches spécialisées restent accessibles par nom. Les exercices sur les quatre Hooks précèdent un récapitulatif, et le [QCM](../docs/qcm-2.html) vérifie le choix des dépendances, le nettoyage et la lecture de l’âge. Les formulaires sont travaillés dans un projet distinct pour éviter de perturber le tableau de bord.

**Preuves et limite.** Les 19 noms restent lisibles sur une ligne à 390 pixels de large. Les Hooks spécialisés comme `useInsertionEffect` ont un cas d’usage et une mise en garde. Ils restent des références à consulter, sans atelier individuel. La durée réelle du parcours reste à évaluer avec une promotion.
