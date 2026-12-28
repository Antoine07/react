## Suivre les exercices d’une promotion
**Utilisateur** — Un formateur accompagne Ada et Lin dans un atelier de cinq exercices. Il doit pouvoir retrouver un étudiant, valider son travail et lire le total de la classe sans recompter chaque fiche.

**Problème** — Plusieurs vues représentent les mêmes données. Si Lin passe de zéro à une validation, sa carte, sa fiche et le total doivent tous refléter ce changement. Le filtre ne doit jamais changer le bilan.

**Objectif de la semaine** — Construire et défendre ce flux complet dans un seul projet JavaScript. Le premier jour commence dans un fichier HTML. Après les compteurs, [passez à Vite](vite.html). Le [guide des Hooks](guide-hooks.html) ouvre le jour 2.

[Commencer par le compteur natif](dom.html) · [Retrouver les fichiers de travail](ressources.html)

## Modèle de données
| Champ | Exemple | Règle |
|---|---|---|
| `id` | `'ada'` | Chaîne unique et stable |
| `name` | `'Ada'` | Texte visible dans la carte |
| `completed` | `2` | Entier de 0 à 5 inclus |

Au démarrage, Ada a validé deux exercices et Lin aucun. Le total initial vaut 2. Après une validation de Lin, sa fiche affiche 1 / 5 et le total vaut 3.

Le périmètre est une promotion et un atelier uniques. Chaque clic correspond à une nouvelle validation. On ne distingue pas encore les exercices par leur identifiant. Le compte visiteur sert à vérifier le refus de lecture.

## Cinq jalons dans le même dépôt
| Jour | Travail à réaliser | Comment vérifier le résultat |
|---|---|---|
| [J1](dashboard.html) | Cartes React, props et état commun | Validez une fois pour Lin. Lin passe à 1, Ada reste à 2 et le total passe à 3. |
| [J2](hooks.html) | Recherche, focus et titre | Tapez « LIN » puis « xyz ». Le total reste à 2. Effacez et tapez de nouveau sans cliquer. |
| [J3](acces.html) | Routes, lecture, connexion et écriture | [Vérifiez le retour de fiche](recherche.html#2) et les quatre vues réseau. Le professeur peut valider. Le visiteur voit un refus. Vérifiez que le fichier public ne fournit plus la liste. |
| [J4](refactorisation.html) | Service HTTP, Hook et reducer | Rejouez le scénario du jour 3. Un clic sur « Valider » doit produire une seule requête de validation. |
| [J5](soutenance.html) | Tests et soutenance | Montrez le test du sixième clic, puis vérifiez dans le navigateur le total après filtrage et le refus du visiteur. |

Les [formulaires](formulaires.html) et [essais de performance](optimisation.html) se font dans un projet séparé. Ils n’ajoutent aucun écran obligatoire au tableau de bord.

Les ateliers [08](dashboard.html#4), [14](hooks.html#8), [20](recherche.html#2), [24](acces.html#2), [30](refactorisation.html#2) et [34](soutenance.html#2) composent le projet fil rouge. Pour suivre l’ensemble du parcours, conservez une copie de votre tableau de bord après chaque étape. Pour travailler sur une seule notion, partez directement des fichiers fournis dans la sandbox. L’atelier 30 fournit une liste à réorganiser. Pour l’atelier 34, présentez votre projet ou préparez le scénario dans `reponses.md`.

## Architecture et validation
Le projet final sépare les routes et la session dans `app`, les composants et les règles du groupe dans `features/students` et le transport dans `services`. L’API locale conserve les données pendant la durée du serveur.

**Scénario de réception** — Connectez le professeur, recherchez « LIN », validez un exercice et ouvrez la fiche. Revenez, effacez le filtre et contrôlez le bilan. Déconnectez-vous et connectez le visiteur. Il doit voir un refus.

**À expliquer** — Où vit la saisie ? Pourquoi la clé reste-t-elle stable ? Quelle opération du serveur décide de la nouvelle valeur ? Que se passe-t-il si la réponse se perd ?

## Livraison et prolongements
Remettez l’application, les tests, les consignes de lancement, une note sur les décisions d’état et d’architecture et un court bilan individuel. Montrez au moins une erreur que vous avez su reproduire et corriger.

[Consulter la grille de soutenance](soutenance.html#3)

**Après la soutenance** — Pour étendre le modèle, distinguez les exercices par identifiant, empêchez la double validation d’un même exercice ou ajoutez plusieurs groupes avec un contrôle d’appartenance côté serveur. Ces extensions ne sont pas nécessaires pour valider la semaine.
