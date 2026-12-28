# Exercice 02 · Afficher un message de fin

Fichier de travail · `exercices/02/main.jsx`

Une borne de dépôt accepte cinq colis. L’utilisateur veut savoir si le dépôt est encore en cours ou terminé.

**Objectif** — Afficher deux états de l’interface à partir d’un seul nombre avec `createElement`.

**Départ** — `renderCounter` affiche un nombre et un bouton « +1 ». La fonction `h` est un raccourci pour `React.createElement`.

1. Repérez les deux éléments créés à l’intérieur de `section`.
2. Ajoutez un paragraphe après le bouton avec `h`.
3. Affichez « En cours » ou « Terminé » selon la valeur de `count`. Laissez React mettre la page à jour.

**Vérification** — Au départ et après quatre clics, le message indique « En cours ». Au cinquième clic, le message devient « Terminé » et le bouton se désactive.

**À rendre** — La fonction modifiée. Expliquez comment le message et le bouton restent cohérents.

## Indices

1. Quels arguments de `h` représentent les enfants de la section ?
2. Quelle condition du bouton indique que la borne est pleine ?
