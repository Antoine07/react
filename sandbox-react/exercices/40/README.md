# Exercice 40 · Réserver la liste au professeur

Fichier de travail · `exercices/40/App.jsx`

Les comptes `prof` et `visiteur` peuvent ouvrir le tableau de bord. Seul `prof` peut consulter les étudiants à l’adresse `/dashboard/students`. Les deux comptes utilisent le code fictif `atelier`.

**Essai** — Avec `visiteur`, ouvrez le lien « Étudiants ». Affichez « Accès refusé » sans aucun score. Avec `prof`, affichez la liste fournie par `GET /api/eleves`. Sans session, toute page privée doit renvoyer à la connexion.
