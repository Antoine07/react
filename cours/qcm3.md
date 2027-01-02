## Fiche de révision · La session
Vous ouvrez le lien d’une fiche privée. TanStack Router reconnaît l’adresse. Que reste-t-il à vérifier avant de montrer les scores ?

- L’adresse choisit la fiche. Le parent garde la recherche.
- Pendant la lecture, la page indique qu’elle attend. Ensuite, elle affiche la liste, un message de liste vide ou une erreur.
- Le serveur vérifie l’identité et les droits à chaque demande privée.
- Le navigateur transmet les cookies autorisés. Un cookie `HttpOnly` reste inaccessible au code de la page.
- Le jeton de renouvellement permet de demander un nouveau JWT après expiration.
- Le port fait partie de l’origine. Le chemin désigne la ressource.
- Dans le projet de la promotion, recharger la page efface le jeton en mémoire.

**À l’oral** — Pourquoi un visiteur connecté peut-il recevoir un refus ?
? Quand faut-il appeler navigate pour revenir à la liste après une suppression ?
Dès le clic sur « Supprimer »|Dès que fetch reçoit une réponse|*Quand le serveur confirme la suppression|À chaque rendu de la fiche
useNavigate fournit la fonction navigate. Appelez-la après avoir vérifié response.ok. En cas de refus, gardez la fiche ouverte pour afficher l’erreur.
? Comment le navigateur envoie-t-il le JWT de la démonstration Express ?
React lit le cookie avec document.cookie|Le routeur décode le jeton|*Le navigateur joint le cookie à la requête concernée|Le formulaire écrit le jeton dans l’adresse
HttpOnly empêche le code de la page de lire le cookie. Le navigateur peut le transmettre à l’API.
? Dans le projet sans renouvellement, que faire si /api/me renvoie 401 dans beforeLoad ?
*Rediriger vers la connexion|Afficher la fiche en attendant|Autoriser la route|Réessayer sans limite
Le serveur ne reconnaît aucune session valide. Une panne réseau doit donner un message distinct.
? Le JWT a expiré mais la session de renouvellement reste valide. Comment lire les données après le premier 401 ?
Redemander le mot de passe|Modifier la date du JWT|*Demander un nouveau JWT puis répéter la lecture une fois|Renvoyer la même requête en boucle
Le serveur vérifie le cookie de renouvellement. En cas de succès, le navigateur reçoit un nouveau cookie d’accès.
? Une page sur http://localhost:8080 appelle http://localhost:8081/api/private avec des cookies. Quelle origine Express doit-il autoriser pour cette page ?
http://localhost:8081/api/private|*http://localhost:8080|http://localhost:8081|Toutes les origines avec *
L’origine de la page comprend le protocole, l’hôte et le port 8080. Le chemin de la ressource ne fait pas partie de cette origine.
? Qui décide si une validation est autorisée ?
Le bouton|Le routeur|Le formulaire|*Le serveur qui reçoit la demande
Les contrôles d’interface servent au parcours. Chaque opération sur les données doit être autorisée côté serveur.
? Que prouve le simple décodage du contenu d’un JWT ?
Que le serveur l’a émis|*Que son contenu est lisible|Que le rôle est valable|Qu’il reste cinq minutes
Il faut vérifier l’intégrité et les déclarations attendues avant de faire confiance au contenu.
? Le visiteur connecté demande la liste des étudiants. Quelle réponse le serveur du TP renvoie-t-il ?
*403|401|200 avec tous les étudiants|Une nouvelle clé
Le service du TP reconnaît la session mais refuse ce rôle. Il affiche un refus explicite.
? Dans le projet de la promotion sans renouvellement, que faire si la lecture renvoie 401 après expiration du jeton ?
Répéter le même appel|Conserver la fiche à l’écran|*Retirer la session et inviter à se reconnecter|Changer exp dans React
Un 401 sur cette lecture signale une session absente ou invalide. Une nouvelle connexion est nécessaire.
? Après un clic sur « Valider », la connexion est coupée avant la réponse. Que faire au retour du réseau pour éviter de compter deux fois le clic ?
Incrémenter quand même|Renvoyer dix fois|Supprimer le compte|*Relire la progression confirmée
Le serveur peut avoir traité l’action avant la coupure. Une nouvelle lecture limite le risque de double validation.
? Le composant est démonté avant la réponse de fetch. Que doit faire le nettoyage de l’effet ?
Relancer la lecture|Ignorer le démontage|Vider le DOM à la main|*Annuler la requête et ignorer la réponse obsolète
Le nettoyage protège contre les réponses devenues inutiles.
? Dans TanStack Router, que renvoie studentRoute.useParams() pour /eleves/ada avec le chemin /eleves/$id ?
Le dossier complet|*La chaîne ada dans id|Le nombre de fiches|Le nom de la route
Le paramètre identifie la ressource. La liste ou l’API fournit ses données.
? Le serveur renvoie HTTP 404 à fetch. Comment détecter cette erreur avant de lire le JSON ?
Attendre que fetch rejette automatiquement la promesse|Chercher une liste vide|*Vérifier response.ok|Supposer que la réponse contient les données
fetch peut résoudre la promesse avec une réponse HTTP d’erreur. Le code doit la traiter explicitement.
? Un changement de thème concerne toutes les cartes. Où garder sa valeur ?
Dans chaque carte|*Dans le parent qui la fournit par contexte|Dans le tableau filtré|Dans chaque bouton
Le parent conserve le choix. Les cartes lisent la valeur du fournisseur commun.
