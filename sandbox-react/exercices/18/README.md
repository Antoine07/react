# Atelier 18 · Inscrire un étudiant et confirmer le mot de passe

Fichier de travail · `exercices/18/Registration.jsx`

Lors d’une inscription à un atelier, une erreur de frappe dans le mot de passe peut bloquer le participant. Il faut détecter cette erreur avant confirmation.

**Objectif** — Valider plusieurs champs ensemble avec Zod et React Hook Form.

**Départ** — Le formulaire local sait déjà vérifier le prénom, l’adresse électronique et l’âge. `Registration.jsx` importe le schéma de `schema.js`. Aucun compte n’est créé. Utilisez uniquement des valeurs fictives.

1. Ajoutez le nom de famille (deux caractères minimum après nettoyage), un mot de passe fictif (huit caractères minimum) et sa confirmation. Masquez les deux saisies de mot de passe.
2. Affichez chaque erreur sous le champ concerné. Si les deux mots de passe diffèrent, signalez-le sous la confirmation. Aucune saisie invalide ne doit appeler `saveStudent`.
3. Après succès, affichez uniquement le prénom et le nom, puis videz tous les champs. Ne journalisez aucun mot de passe.

**Vérification** — Utilisez Ada, Lovelace, ada@example.org et 18. Essayez `exemple1` et `exemple2`. La confirmation est refusée et la saisie reste disponible. Corrigez la seconde valeur en `exemple1`. Le formulaire se vide et la confirmation indique « Ada Lovelace ».

**À rendre** — Le composant, son schéma et le résultat des deux essais. Où placer la règle qui dépend des deux champs ?

## Indices

1. À quel moment les deux valeurs sont-elles disponibles ensemble ?
2. Comment associer une erreur de l’objet à un champ précis ? Quelle opération du formulaire le remet dans son état initial ?
