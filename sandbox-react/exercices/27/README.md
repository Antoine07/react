# Exercice 27 · Modifier une seule ligne du panier

Fichier de travail · `exercices/27/cycle.js`

Corrigez le reducer du panier. À la confirmation d’une quantité, les autres articles disparaissent.

La confirmation doit terminer l’attente, conserver le statut de réussite et remplacer seulement l’article concerné. L’ancien panier doit rester intact.

**Essai** — Le panier passe de deux carnets et un stylo à deux carnets et trois stylos. Les quatre contrôles du terminal doivent afficher `true`.

```bash
docker compose exec sandbox node exercices/27/cycle.js
```
