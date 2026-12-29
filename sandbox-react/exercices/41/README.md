# Exercice 41 · Construire le tableau de bord sécurisé

Fichier de travail · `exercices/41/App.jsx`

Créez un tableau de bord réservé au professeur. Affichez l’effectif, le total des validations et le pourcentage de progression. Chaque étudiant peut valider cinq exercices.

Ajoutez une recherche et une fiche par étudiant. Chargez les scores avec TanStack Query depuis `GET /api/eleves`. Une session expirée doit ramener à la connexion. Un visiteur doit voir « Accès refusé ».

**Essai** — Connectez-vous avec `prof` et le code fictif `atelier`. Cherchez Lin et ouvrez sa fiche. Les statistiques doivent toujours porter sur toute la promotion. Déconnectez-vous, puis utilisez `visiteur` avec le même code. Même en revenant en arrière, aucun score ne doit réapparaître.
