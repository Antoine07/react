# Exercice 16 · Empêcher un prénom trop long

Fichier de travail · `exercices/16/Manual.jsx`

Une imprimante de badges accepte entre 2 et 20 caractères pour le prénom. Un nom trop long risque d’être coupé à l’impression.

**Objectif** — Valider une valeur nettoyée avant de la confirmer.

**Départ** — `handleSubmit` retire déjà les espaces extérieurs et bloque les prénoms de moins de deux caractères. Le formulaire affiche une erreur et la dernière valeur confirmée.

1. Ajoutez le contrôle de longueur maximale. En cas de dépassement, affichez « 20 caractères maximum. » et conservez la dernière confirmation.
2. Confirmez « Ada », puis `abcdefghijklmnopqrst` entouré d’espaces. Ajoutez un `u` à la suite des lettres et soumettez.
3. Corrigez la saisie et confirmez avec Entrée.

**Vérification** — Les 20 lettres sont acceptées. À 21, l’erreur apparaît et les 20 lettres restent confirmées. Après une saisie valide, le message disparaît. Essayez aussi une seule lettre.

**À rendre** — La condition ajoutée et les résultats pour 1, 20 et 21 caractères.

## Indices

1. Quelle variable contient le prénom sans les espaces extérieurs ?
2. Quelle partie du gestionnaire doit rester inaccessible quand le prénom est trop long ?
