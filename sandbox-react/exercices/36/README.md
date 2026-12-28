# Exercice 36 · Actualiser la progression avec TanStack Query

Fichier de travail · `exercices/36/Groups.jsx`

Un atelier comporte deux groupes. Quand le formateur passe du groupe A au groupe B, il voit encore Ada. Après une validation, le score de Lin reste parfois inchangé.

**Objectif** — Identifier les données dans le cache de TanStack Query et actualiser uniquement le groupe modifié.

**Départ** — `Groups.jsx` contient l’écran et les appels à TanStack Query. `groupApi.js` simule le serveur et numérote les lectures de chaque groupe. Laissez ce fichier intact. Le rechargement complet réinitialise la simulation.

1. Attendez la première lecture de A puis ouvrez B. Faites en sorte que chacun affiche sa propre fiche et retrouve ses données lors d’un retour rapide.
2. Sur B, validez une seule fois. Faites apparaître la progression confirmée par le serveur sans recharger A. Attendez la fin de l’actualisation avant de permettre une autre validation.
3. Rechargez pour réinitialiser la simulation. Pendant les 60 secondes de fraîcheur des données, ouvrez A puis B, validez pour Lin, attendez le résultat, revenez sur A puis sur B.

**Vérification** — Ada reste à 2 / 5 avec la lecture n° 1. Lin passe à 1 / 5 avec la lecture n° 2. Le dernier aller-retour ne déclenche aucune lecture supplémentaire.

**À rendre** — Le composant et un tableau indiquant le nom, le score et le numéro de lecture à chaque étape. Pourquoi éviter de relire toute la classe ?

## Indices

1. Comment le cache distingue-t-il les résultats de deux appels ayant des paramètres différents ?
2. À la fin d’une écriture, comment retrouver le groupe concerné même si la sélection a changé ?
