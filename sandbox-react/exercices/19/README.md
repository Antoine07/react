# Exercice 19 · Charger un article de blog

Fichiers de travail · `exercices/19/App.jsx` · `public/exercices/19/posts.json`

En ouvrant un article, on lit « Article introuvable » avant de voir son contenu. Affichez « Chargement… » pendant l’attente et traitez les différents résultats de la lecture.

**Essais** — Rechargez la page dans chaque cas. Restaurez le fichier JSON après les essais.

| Situation | Résultat attendu |
|---|---|
| Adresse terminée par `/port` | Le marché du port et son texte |
| Adresse terminée par `/inconnu` | Article introuvable |
| Fichier contenant `[]` | Aucun article publié |
| Fichier contenant seulement `[` | Données indisponibles |
