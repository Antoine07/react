# Exercice 09 · Effacer la saisie et replacer le curseur

Fichier de travail · `exercices/09/main.jsx`

À l’accueil d’un événement, deux guichets recherchent des participants. Après avoir effacé un prénom, l’agent veut saisir le suivant immédiatement.

**Objectif** — Utiliser `useRef` pour redonner le focus au bon champ.

**Départ** — Chaque groupe possède son propre champ. Le bouton « Effacer » le vide déjà. Dans `SearchField`, la fonction `clearSearch` et la référence `inputRef` sont fournies.

1. Tapez « Ada » dans le groupe A et « Lin » dans le groupe B. Effacez B puis tapez « Léa » sans cliquer ailleurs. Observez où va la saisie.
2. Complétez `clearSearch` pour que le curseur revienne dans le champ du groupe concerné.
3. Inversez les groupes. Essayez aussi d’activer le bouton avec Tab puis Entrée.

**Vérification** — Après le premier scénario, A contient « Ada » et B « Léa ». Effacer A laisse B intact.

**À rendre** — Le gestionnaire modifié. Comment retrouvez-vous le bon champ alors que les deux boutons ont le même texte ?

## Indices

1. Suivez la prop `ref` du champ jusqu’à l’objet créé dans le composant.
2. Quelle méthode du navigateur donne le focus à un champ ?
