# Atelier 20 · Retrouver la recherche en revenant d’une fiche

Fichier de travail · `exercices/20/App.jsx`

Le formateur filtre la classe, ouvre une fiche puis revient à la liste. Il doit actuellement retaper sa recherche à chaque retour.

**Objectif** — Conserver une saisie pendant la navigation entre deux vues.

**Départ** — `App.jsx` contient les deux routes, la lecture locale, la liste et les fiches. Ada commence à 2 / 5 et Lin à 0 / 5. Les validations de cet exercice restent locales au navigateur.

1. Rechargez l’aperçu pour repartir des données initiales. Tapez « LIN », validez une fois pour Lin et ouvrez sa fiche.
2. Revenez avec « Retour à la liste ». Faites en sorte que la recherche et la progression survivent à cet aller-retour.
3. Contrôlez aussi le total de la classe et l’affichage après avoir effacé la recherche.

**Vérification** — La fiche de Lin indique 1 / 5. Au retour, le champ contient toujours « LIN », seule la carte de Lin apparaît et le bilan vaut 3. Effacer réaffiche les deux cartes. Une actualisation complète rétablit les données initiales.

**À rendre** — Le fichier modifié. Expliquez ce qui doit rester en mémoire pendant la consultation d’une fiche.

## Indices

1. Quel composant disparaît à l’ouverture d’une fiche ? Lequel reste présent ?
2. La fiche et le bilan ont-ils besoin des seuls résultats de la recherche ?
