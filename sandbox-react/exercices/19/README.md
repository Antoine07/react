# Exercice 19 · Attendre les données avant d’annoncer une fiche absente

Fichiers de travail · `exercices/19/App.jsx` · `public/exercices/19/eleves.json`

Corrigez la page d’Ada. Elle affiche brièvement « Étudiant introuvable » avant de recevoir les données. Affichez un message de chargement pendant l’attente.

**Essais** — Ouvrez `/exercices/19/eleves/ada` et rechargez la page pour chaque cas. Restaurez le fichier JSON après les essais.

| Cas | Affichage attendu après chargement |
|---|---|
| Fichier initial | Fiche d’Ada |
| Adresse terminée par `/inconnu` | Étudiant introuvable |
| Fichier contenant `[]` | Aucune inscription |
| Fichier contenant uniquement `[` | Données indisponibles |
