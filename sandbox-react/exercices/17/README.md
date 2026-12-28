# Exercice 17 · Tester les limites sans ouvrir le formulaire

Fichiers de travail · `exercices/17/badge.js` · `exercices/17/check.js`

Un organisateur importe des inscriptions depuis un fichier. Certaines lignes contiennent un âge écrit en texte et certains prénoms dépassent la place disponible sur le badge.

**Objectif** — Tester un schéma Zod sans navigateur et identifier le champ qui provoque un refus.

**Départ** — `badge.js` définit `studentSchema`. Il vérifie le prénom, l’e-mail et un âge entier de 18 ans minimum. `check.js` exécute déjà un premier essai. Lancez la commande fournie.

1. Dans `badge.js`, limitez le prénom à 20 caractères après nettoyage. Conservez les règles existantes.
2. Dans `check.js`, testez « Ada » et « ada@example.org » avec les âges `17`, `18`, puis `'18'`.
3. Testez enfin le prénom `abcdefghijklmnopqrstu` avec l’âge numérique 18. Pour chaque refus, relevez le champ concerné.

**Vérification** — Les quatre essais doivent produire respectivement un refus sur l’âge, une acceptation, un refus sur l’âge et un refus sur le prénom. Relancez le script après vos modifications.

**À rendre** — Les deux fichiers et les quatre résultats. Pourquoi les deux valeurs qui se lisent « 18 » sont-elles traitées différemment ?

```bash
docker compose exec sandbox node exercices/17/check.js
```

## Indices

1. Quelle méthode de Zod permet de fixer une longueur maximale ?
2. Que trouve-t-on dans `error.issues` quand `safeParse` échoue ?
