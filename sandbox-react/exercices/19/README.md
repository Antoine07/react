# Exercice 19 · Attendre les données avant d’annoncer une fiche absente

Fichiers de travail · `exercices/19/App.jsx` · `public/exercices/19/eleves.json`

Pendant le chargement de la fiche d’Ada, le site annonce brièvement « Étudiant introuvable ». Ada est pourtant inscrite.

**Objectif** — Différencier une attente, une erreur de lecture, une classe vide et une fiche absente.

**Départ** — Les routes et la lecture du fichier JSON fonctionnent. Dans `App`, `state.status` indique l’état de la requête. Utilisez « Ouvrir seul ». Le fichier de données indiqué sert uniquement aux essais. Conservez son contenu original.

1. Ralentissez le réseau dans les outils du navigateur et rechargez `/exercices/19/eleves/ada`. Notez le premier message.
2. Dans `App`, décidez quand les routes disposent de suffisamment d’informations pour afficher une fiche. Prévoyez un message distinct pour chaque situation.
3. Rejouez les quatre cas ci-dessous. Rechargez à chaque essai. Restaurez ensuite le fichier initial et la vitesse normale.

**Vérification** — Chaque essai commence par un message d’attente.

| Fin de l’adresse | Contenu du fichier | Résultat final |
|---|---|---|
| `/ada` | Initial | Fiche d’Ada |
| `/inconnu` | Initial | Étudiant introuvable |
| `/ada` | `[]` | Aucune inscription |
| `/ada` | Un seul caractère `[` | Données indisponibles |

**À rendre** — Le composant et un tableau des quatre essais avec le premier message et le résultat final.

## Indices

1. Une liste vide provisoire prouve-t-elle que le fichier est vide ?
2. À quel moment `StudentProfile` peut-il vraiment conclure que l’identifiant est absent ?
