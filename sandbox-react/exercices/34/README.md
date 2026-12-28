# Atelier 34 · Présenter et justifier le fonctionnement du tableau de bord

Fichier de travail · `exercices/34/reponses.md`

Vous présentez à un formateur un tableau de bord qui suit les validations de sa classe. Il veut vérifier la fiabilité des scores et les droits des utilisateurs.

**Objectif** — Défendre des choix de conception à partir d’une démonstration reproductible.

**Départ** — La sandbox contient un tableau de bord utilisable dans `dashboard`, les tests de parcours et une trame de présentation dans `reponses.md`. Les comptes `prof` et `visiteur` utilisent le code `atelier`. Vous pouvez également présenter votre propre version du projet.

1. Connectez-vous comme professeur. Présentez le besoin, relevez le total actuel et choisissez une personne sous le plafond de cinq.
2. Filtrez son nom, annoncez le prochain total, validez, ouvrez sa fiche et revenez à la liste. Comparez le résultat à votre prévision.
3. Montrez le refus de lecture du visiteur. Présentez un test de parcours fourni, puis justifiez un choix technique et une limite du prototype.

**Vérification** — Le filtre persiste, la validation ajoute exactement un point au total et le visiteur ne voit aucun score. Si les deux personnes sont au plafond, utilisez le scénario de validation simulé par les tests.

**À préparer** — Une démonstration, le tableau des résultats observés et une trace de test de secours. Expliquez comment le serveur contrôle les accès.

```bash
docker compose exec sandbox npm test -- tests/dashboard.test.jsx
```

## Indices

1. Quel total la classe devrait-elle conserver quand une carte est masquée ?
2. Quel test permet de montrer le parcours même si les données de démonstration ont changé ?
