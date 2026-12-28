# Exercice 27 · Mettre à jour une seule ligne du panier

Fichier de travail · `exercices/27/cycle.js`

Une papeterie vend des carnets et des stylos. Le serveur confirme une nouvelle quantité de stylos. Le panier perd alors toutes ses lignes.

**Objectif** — Calculer le prochain état avec un reducer sans modifier les données d’origine.

**Départ** — `cycle.js` contient un panier de deux carnets et d’un stylo, une action `quantityConfirmed` qui porte la quantité de stylos à trois et un appel au reducer. Tout se teste dans le terminal.

1. Lancez le script et relevez les propriétés disparues après la confirmation.
2. Réparez le traitement de l’action. Conservez le statut du panier, terminez l’attente et remplacez uniquement la ligne confirmée.
3. Vérifiez que l’ancien panier est intact et que la ligne des carnets conserve sa référence.

**Vérification** — Le panier obtenu a le statut `success` et `pending` vaut `false`. Il contient deux carnets et trois stylos. Le panier initial contient toujours un seul stylo. Les quatre contrôles du script doivent afficher `true`.

**À rendre** — La branche modifiée, les quatre résultats et une phrase expliquant pourquoi le reducer n’envoie aucune requête.

```bash
docker compose exec sandbox node exercices/27/cycle.js
```

## Indices

1. Le retour d’un reducer remplace-t-il tout l’état ou seulement les propriétés mentionnées ?
2. Quelle donnée permet d’identifier la ligne à remplacer sans se fier à sa position ?
