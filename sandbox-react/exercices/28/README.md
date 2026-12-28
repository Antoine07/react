# Exercice 28 · Éviter des rendus inutiles dans un carnet d’adresses

Fichier de travail · `exercices/28/Selection.jsx`

Dans un carnet d’adresses, ouvrir l’aide déclenche un nouveau rendu de chaque contact. Pourtant les noms et la sélection n’ont pas changé.

**Objectif** — Vérifier si `useCallback` évite des rendus de composants déjà optimisés avec `memo`.

**Départ** — Dans `Selection.jsx`, deux cartes reçoivent un nom et une fonction de sélection. Ouvrez l’exercice seul et affichez la console. Chaque carte signale ses rendus avec `console.count`.

1. Affichez puis masquez l’aide. Comptez les rendus supplémentaires de chaque carte en excluant le chargement.
2. Utilisez `useCallback` pour stabiliser la fonction de sélection. Gardez `memo` et les traces pour comparer.
3. Rechargez, rejouez les deux clics puis sélectionnez Lin et Ada successivement.

**Vérification** — Les deux clics sur l’aide ne doivent plus provoquer de rendu des cartes. Les boutons de sélection fonctionnent toujours et la dernière sélection est Ada.

**À rendre** — La déclaration modifiée et un relevé avant/après pour chaque carte. Quelle prop changeait lorsque l’aide apparaissait ?

## Indices

1. À chaque exécution du parent, quels objets ou fonctions sont recréés ?
2. Quelles valeurs le gestionnaire lit-il en dehors de ses paramètres ?
