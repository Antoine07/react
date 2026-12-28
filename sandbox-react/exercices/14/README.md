# Atelier 14 · Filtrer les cartes sans modifier le total

Fichier de travail · `exercices/14/App.jsx`

Ada a validé deux exercices et Lin aucun. Quand le formateur cherche Lin, le bilan de la classe tombe à zéro, alors qu’aucune validation n’a été annulée.

**Objectif** — Distinguer les données de toute la classe de celles qui correspondent à un filtre.

**Départ** — Le fichier fourni contient les cartes, le champ de recherche et le bouton « Effacer ». Seuls le calcul du bilan et le retour du curseur sont à revoir.

1. Reproduisez le défaut avec « Lin ». Expliquez pourquoi le nombre de cartes et le total des validations doivent évoluer différemment.
2. Affichez séparément le nombre de personnes visibles et le total de la classe.
3. Permettez de taper un autre nom après « Effacer » sans cliquer de nouveau dans le champ.

**Vérification** — Sans ajouter de validation, cherchez « Lin », puis « xyz », puis effacez. Vous devez voir une personne, aucune, puis deux. Le bilan reste à 2. Tapez « Ada » immédiatement après avoir effacé.

**À rendre** — Le composant modifié et une phrase expliquant comment retrouver les deux nombres à chaque rendu.

## Indices

1. Quel tableau contient encore Ada quand vous cherchez Lin ?
2. À quel moment faut-il replacer le curseur dans le champ ?
