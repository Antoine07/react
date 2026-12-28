# Exercice 12 · Choisir entre un calcul, un clic et un effet

Fichier de travail · `exercices/12/reponses.md`

Une équipe prépare une page de suivi. Elle veut savoir quelles tâches effectuer pendant l’affichage, après un clic ou lors d’un changement de données.

**Objectif** — Justifier le choix entre calcul, gestionnaire d’événement et effet.

**Départ** — Imaginez une liste avec Ada (2 validations) et Lin (0) sur un objectif de 5 chacun. Le filtre doit permettre de retrouver un prénom. Un bouton « Effacer » vide la recherche. Complétez le tableau de `reponses.md` en décrivant le comportement attendu, sans écrire de composant.

1. Proposez une façon d’afficher le travail restant pour chaque étudiant.
2. Expliquez comment permettre une nouvelle saisie immédiatement après « Effacer ».
3. Décidez comment synchroniser le titre de l’onglet avec le nombre de résultats et restaurer le titre initial quand la liste disparaît.

**Vérification** — Votre proposition doit expliquer les trois observations attendues. Il reste 3 exercices à Ada et 5 à Lin. Chercher Lin donne un résultat. Après « Effacer », les deux noms reviennent et le champ accepte la frappe suivante.

**À rendre** — Trois lignes dans `reponses.md`. Pour chacune, indiquez votre choix, le moment où le code intervient et un test.
