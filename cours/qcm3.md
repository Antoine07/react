## Fiche de révision · La session
- Le routeur choisit une vue. La lecture peut être en attente, en erreur, vide ou réussie.
- La connexion vérifie l’identité. Le contrôle des droits protège chaque opération.
- La signature ou le code d’authentification protège l’intégrité du jeton.
- Le serveur contrôle aussi l’émetteur, l’audience et l’expiration.
- Le client du TP oublie son jeton au rechargement.

**À l’oral** — Pourquoi supprimer la copie publique du JSON ? Dans quel cas la déconnexion locale laisse-t-elle encore un jeton utilisable ?
? Qui décide si une validation est autorisée ?
Le bouton|Le routeur|Le formulaire|*Le serveur qui reçoit la demande
Les contrôles d’interface servent au parcours. Chaque opération sur les données doit être autorisée côté serveur.
? Que prouve le simple décodage du contenu d’un JWT ?
Que le serveur l’a émis|*Que son contenu est lisible|Que le rôle est valable|Qu’il reste cinq minutes
Il faut vérifier l’intégrité et les déclarations attendues avant de faire confiance au contenu.
? Le visiteur connecté demande la liste des étudiants. Quelle réponse le serveur du TP renvoie-t-il ?
*403|401|200 avec tous les étudiants|Une nouvelle clé
Le service du TP reconnaît la session mais refuse ce rôle. Il affiche un refus explicite.
? La lecture de la liste renvoie 401 après expiration du jeton. Que doit faire le tableau de bord ?
Répéter le même appel|Conserver la fiche à l’écran|*Retirer la session et inviter à se reconnecter|Changer exp dans React
Un 401 sur cette lecture signale une session absente ou invalide. Une nouvelle connexion est nécessaire.
? Après un clic sur « Valider », la connexion est coupée avant la réponse. Que faire au retour du réseau pour éviter de compter deux fois le clic ?
Incrémenter quand même|Renvoyer dix fois|Supprimer le compte|*Relire la progression confirmée
Le serveur peut avoir traité l’action avant la coupure. Une nouvelle lecture limite le risque de double validation.
? Le composant est démonté avant la réponse de fetch. Que doit faire le nettoyage de l’effet ?
Relancer la lecture|Ignorer le démontage|Vider le DOM à la main|*Annuler la requête et ignorer la réponse obsolète
Le nettoyage protège contre les réponses devenues inutiles.
? Avec /eleves/:id, que fournit useParams pour /eleves/ada ?
Le dossier complet|*La chaîne ada dans id|Le nombre de fiches|Le nom de la route
Le paramètre identifie la ressource. La liste ou l’API fournit ses données.
? Le serveur renvoie HTTP 404 à fetch. Comment détecter cette erreur avant de lire le JSON ?
Attendre que fetch rejette automatiquement la promesse|Chercher une liste vide|*Vérifier response.ok|Supposer que la réponse contient les données
fetch peut résoudre la promesse avec une réponse HTTP d’erreur. Le code doit la traiter explicitement.
? Un changement de thème concerne toutes les cartes. Où garder sa valeur ?
Dans chaque carte|*Dans le parent qui la fournit par contexte|Dans le tableau filtré|Dans chaque bouton
Le parent conserve le choix. Les cartes lisent la valeur du fournisseur commun.
