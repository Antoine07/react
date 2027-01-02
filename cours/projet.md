## Suivre les exercices d’une promotion
Un formateur recherche Lin, valide un exercice et ouvre sa fiche pour vérifier son score. En revenant à la liste, il veut retrouver sa recherche et le total de toute la promotion. C’est le parcours que vous allez construire dans votre tableau de bord.

Si Lin gagne un point, sa carte, sa fiche et le total changent ensemble. Masquer Ada avec un filtre ne doit jamais retirer ses points du total.

Les exercices courts sont indépendants. En fin de journée, un atelier reprend le tableau de bord. Vous pouvez faire chaque atelier séparément ou enrichir le même projet pendant les cinq jours.

[Commencer par le compteur natif](dom.html) · [Retrouver les fichiers de travail](ressources.html)

## Modèle de données
Deux étudiants peuvent porter le même prénom. Pour ajouter un point à la bonne personne, chaque fiche comporte un identifiant stable. Le nom sert à l’affichage et le nombre d’exercices validés sert au calcul du total.

| Champ | Exemple | Règle |
|---|---|---|
| `id` | `'ada'` | Chaîne unique et stable |
| `name` | `'Ada'` | Texte visible dans la carte |
| `completed` | `2` | Entier de 0 à 5 inclus |

Au démarrage, Ada a validé deux exercices et Lin aucun. Le total initial vaut 2. Après une validation de Lin, sa fiche affiche 1 / 5 et le total vaut 3.

Chaque étudiant peut valider cinq exercices. Un clic ajoute un point. Le compte visiteur permet de vérifier le refus d’accès.

## Un atelier de synthèse par jour
À chaque étape, vérifiez ce que le formateur peut faire. Gardez aussi un exemple qui doit continuer à fonctionner quand vous enrichissez le tableau de bord.

| Jour | Travail à réaliser | Comment vérifier le résultat |
|---|---|---|
| [J1](dashboard.html) | Cartes React, props et état commun | Validez une fois pour Lin. Lin passe à 1, Ada reste à 2 et le total passe à 3. |
| [J2](formulaires.html#10) | Recherche, focus et titre | Tapez « LIN » puis « xyz ». Le total reste à 2. Effacez et tapez de nouveau sans cliquer. |
| [J3](acces.html) | Routes, lecture, connexion et écriture | [Vérifiez le retour de fiche](recherche.html#2) et les quatre vues réseau. Le professeur peut valider. Le visiteur voit un refus. Vérifiez que le fichier public ne fournit plus la liste. |
| [J4](refactorisation.html) | Service HTTP, Hook et reducer | Rejouez le scénario du jour 3. Un clic sur « Valider » doit produire une seule requête de validation. |
| [J5](soutenance.html) | Tests et soutenance | Montrez le test du sixième clic, puis vérifiez dans le navigateur le total après filtrage et le refus du visiteur. |

Les [formulaires](formulaires.html) et [essais de performance](optimisation.html) se font dans un projet séparé. Ils n’ajoutent aucun écran obligatoire au tableau de bord.

Les ateliers [08](dashboard.html#4), [14](hooks.html#8), [20](recherche.html#2), [24](acces.html#2), [30](refactorisation.html#2) et [34](soutenance.html#2) composent le projet fil rouge.

## Architecture et validation
Quand Lin gagne un point, le bouton, la requête et le calcul du total ont chacun un rôle. Dans le projet final, `features/students` contient les composants et les règles de calcul, `services` envoie les requêtes et `app` gère les routes et la session. L’API locale conserve les scores tant que le serveur fonctionne.

**Scénario de réception** — Connectez le professeur, recherchez « LIN », validez un exercice et ouvrez la fiche. Revenez, effacez le filtre et contrôlez le bilan. Déconnectez-vous et connectez le visiteur. Il doit voir un refus.

**À expliquer** — Où vit la saisie ? Pourquoi la clé reste-t-elle stable ? Quelle opération du serveur décide de la nouvelle valeur ? Que se passe-t-il si la réponse se perd ?

## Livraison et prolongements
Remettez l’application, les tests, les consignes de lancement, une note sur les décisions d’état et d’architecture et un court bilan individuel. Montrez au moins une erreur que vous avez su reproduire et corriger.

[Consulter la grille de soutenance](soutenance.html#3)

**Après la soutenance** — Pour étendre le modèle, distinguez les exercices par identifiant, empêchez la double validation d’un même exercice ou ajoutez plusieurs groupes avec un contrôle d’appartenance côté serveur. Ces extensions ne sont pas nécessaires pour valider la semaine.
