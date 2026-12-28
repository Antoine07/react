# Exercice 06 · Ajouter deux points sans dépasser cinq

Fichier de travail · `exercices/06/main.jsx`

Dans un quiz, une bonne réponse rapporte deux points. Le score maximal est cinq, même si le joueur part de quatre.

**Objectif** — Calculer un nouvel état à partir du score en cours et respecter une limite.

**Départ** — Les deux compteurs indépendants d’Ada et de Lin commencent à zéro. Chacun possède un bouton « +1 ».

1. Avant de coder, prédisez le score après deux appels à `setCount(count + 1)` dans un même clic en partant de zéro.
2. Remplacez « +1 » par « +2 ». Faites respecter le barème à chaque clic.
3. Désactivez le bouton du joueur qui atteint le plafond.

**Vérification** — Trois clics pour Ada donnent 0 → 2 → 4 → 5. Lin reste à zéro et peut encore marquer.

**À rendre** — Le gestionnaire et votre prédiction. Pourquoi deux mises à jour identiques ne donnent-elles pas forcément deux points ?

## Indices

1. Quelle valeur de `count` le gestionnaire a-t-il reçue lors du rendu ?
2. Comment prendre la plus petite valeur entre le nouveau score et le plafond ?
