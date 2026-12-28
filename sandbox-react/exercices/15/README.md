# Exercice 15 · Annuler une modification

Fichier de travail · `exercices/15/Controlled.jsx`

Sur une borne d’impression de badges, une personne commence à corriger son prénom puis change d’avis. Elle veut retrouver le dernier prénom confirmé.

**Objectif** — Distinguer une saisie en cours de la valeur déjà enregistrée.

**Départ** — Le formulaire affiche un champ, un aperçu et la dernière confirmation. Les valeurs `name` et `confirmed` existent déjà.

1. Confirmez « Ada », puis tapez « Lin » sans confirmer. Repérez la valeur affichée sur chaque ligne.
2. Ajoutez un bouton « Annuler » à côté de « Confirmer ». Il doit restaurer la saisie sans soumettre le formulaire.
3. Rechargez ensuite la page et essayez d’annuler avant toute confirmation.

**Vérification** — Dans le premier cas, le champ, l’aperçu et la confirmation indiquent « Ada » après annulation. Dans le second, tapez « Lin » et annulez. Le champ redevient vide et la confirmation reste « aucune ».

**À rendre** — Le bouton et les résultats des deux essais. Quelle valeur doit rester intacte lors de l’annulation ?

## Indices

1. Quel état alimente le champ contrôlé ?
2. Quel est le comportement par défaut d’un bouton dans un formulaire ?
