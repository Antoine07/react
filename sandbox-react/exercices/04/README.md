# Exercice 04 · Personnaliser un composant avec les props

Fichier de travail · `exercices/04/main.jsx`

Ada doit réaliser trois exercices et Lin cinq. Les deux cartes affichent aujourd’hui le même objectif.

**Objectif** — Personnaliser deux exemplaires d’un composant avec une prop.

**Départ** — `Counter` reçoit le prénom, la progression `value` et la fonction `increment`. Les deux cartes partagent volontairement le même nombre `count`. Gardez ce fonctionnement pour observer ses conséquences.

1. Ajoutez une prop `max` à `Counter`. Affichez le nombre réalisé et l’objectif sur chaque carte.
2. Dans `renderCounter`, donnez l’objectif 3 à Ada et 5 à Lin.
3. Désactivez chaque bouton dès que la progression atteint ou dépasse son propre objectif.

**Vérification** — Au départ, vérifiez 0 / 3 et 0 / 5. Cliquez trois fois pour Ada. Seul le bouton de Lin doit rester actif. Cliquez une fois pour Lin et notez les deux fractions, même si l’une dépasse l’objectif.

**À rendre** — Le composant et ses deux appels. Pourquoi un clic pour Lin peut-il encore modifier le nombre affiché pour Ada ?

## Indices

1. Repérez la limite fixe utilisée par le bouton.
2. Comparez les valeurs de `value` et de `max` reçues par les deux cartes.
