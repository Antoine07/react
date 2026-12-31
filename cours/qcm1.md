## Fiche de révision · Le compteur
Deux compteurs affichent zéro. Vous cliquez sur celui d’Ada. Suivez le trajet du clic pour expliquer ce qui change dans la page.

- Le DOM représente les éléments de la page.
- Un composant décrit ce que React doit afficher.
- Le parent transmet les props. Chaque compteur garde son score avec `useState`.
- Le clic demande une mise à jour. React recalcule la vue puis modifie le DOM si nécessaire.

**À l’oral** — Quand Ada gagne un point, pourquoi le score de Lin peut-il rester à zéro ?
? Qui modifie le DOM dans le premier compteur natif ?
Le moteur JSX|*La fonction renderCounter|La modification de count seule|Le fichier HTML à chaque clic
L’affectation à textContent se trouve dans renderCounter. Une variable JavaScript seule ne met pas à jour la page.
? Que renvoie React.createElement ?
Un nœud DOM déjà inséré|Une racine|Un gestionnaire|*Une description d’élément
La description est utilisée par React pour déterminer le rendu à effectuer.
? Quelle écriture déclenche increment uniquement au clic sur le bouton ?
*onClick={increment}|onClick={increment()}|onClick="increment()"|onClick={count + 1}
Il faut fournir une fonction. Les parenthèses l’appelleraient immédiatement pendant le calcul du JSX.
? À partir de 0, deux appels à setCount(count + 1) dans le même gestionnaire donnent…
0|2|*1|Une erreur
Chaque remplacement se fonde sur le même instantané de count. Les deux demandent la valeur 1.
? Où calculer les exercices restants ?
Dans une requête|*Pendant le rendu|Dans un second état synchronisé|Dans le DOM après chaque clic
Le reste se déduit de la limite et du nombre de validations.
? Que doit faire le parent pour mettre à jour un étudiant ?
Changer ses props dans l’enfant|Modifier le tableau en place|Changer toutes les clés|*Produire un tableau avec la fiche mise à jour
Une copie du tableau et de la ligne concernée préserve les valeurs du rendu précédent.
? Comment revenir à zéro après un clic sur « Recommencer » ?
Recharger le navigateur|*Appeler setCount(0) dans le gestionnaire|Modifier la prop name|Réécrire le DOM
La valeur cible est connue. Le setter de cette instance suffit.
