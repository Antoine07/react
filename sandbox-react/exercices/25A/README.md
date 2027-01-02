# Exercice 25A · Reconnaître deux nombres amicaux

Fichier de travail · `exercices/25A/model.js`

Écrivez la fonction pure `areAmicable(a, b)`. La page lui transmet deux entiers positifs et affiche sa réponse.

Deux nombres distincts sont amicaux si la somme des diviseurs positifs de chacun, en excluant le nombre lui-même, est égale à l’autre.

Pour 220, la somme vaut 284. Dans l’autre sens, les diviseurs de 284 donnent 1 + 2 + 4 + 71 + 142 = 220.

**Essais** — La fonction renvoie `true` pour 220 et 284, ainsi que pour 1 184 et 1 210. Elle renvoie `false` pour 10 et 20, et pour 6 et 6.
