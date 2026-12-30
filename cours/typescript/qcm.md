## Avant de commencer
Que peut vérifier TypeScript avant l’exécution ? Que doit encore vérifier le programme lorsqu’il reçoit des données ? Gardez ces deux questions en tête. Le score retient le premier choix validé.
? Après let count = 0, quelle affectation est acceptée ?
count = '1'|count = null|*count = 1|count = false
L’inférence attribue le type number à la variable.
? À quoi sert tsc --noEmit ?
Démarrer un serveur|*Vérifier les types sans générer de JavaScript|Valider les réponses JSON|Lancer le navigateur
Le contrôle des types et la transformation du code sont deux opérations distinctes.
? Un tarif peut être absent ou égal à zéro. Quel test reconnaît uniquement undefined ?
if (!price)|if (price === 0)|if (price)|*if (price === undefined)
Zéro est un tarif valide. Une condition fondée sur sa seule valeur de vérité le confondrait avec une absence.
? Un avatar facultatif manque. Quelle valeur obtient-on en lisant la propriété ?
*undefined|Une chaîne vide|null|Une image par défaut
Il faut prévoir la valeur de remplacement dans le code.
? Comment accéder à une propriété réservée à l’état success ?
Forcer any|*Vérifier le discriminant status|Convertir le résultat en texte|Masquer le message
La condition réduit l’union aux variantes qui portent cette valeur.
? Quelle prop correspond à un gestionnaire appelé avec un identifiant numérique ?
id: number|onPick: string|*onPick: (id: number) => void|onPick: () => number
La fonction reçoit un identifiant et son appelant n’attend aucun résultat.
? Comment déclarer une sélection initialement vide qui peut ensuite contenir un livre ?
useState(null)|useState(false)|useState('')|*Préciser que le type de l’état accepte Book et null
L’état doit accepter les deux situations.
? Pourquoi vérifier input.current avant de donner le focus ?
*Le champ peut être absent du DOM|Le champ est toujours un nombre|Le focus modifie le type|Le navigateur refuse les références
Une référence DOM peut valoir null avant le montage ou après le retrait du champ.
? Quelle relation exprime le T de first<T>(items: T[]) ?
Le tableau est toujours rempli|*Le résultat éventuel a le type d’un élément|Tous les éléments sont du texte|Le résultat est une promesse
Le type générique relie les éléments en entrée à la valeur retournée, qui peut aussi manquer.
? Quelle opération vérifie la forme du JSON à l’exécution ?
Écrire une interface|Ajouter as User|*Appeler le schéma Zod avec safeParse|Déclarer Promise<User>
Le schéma examine les données réelles et renvoie un succès ou des erreurs.
? Une réponse HTTP 200 garantit-elle un e-mail valide ?
Oui avec TypeScript|Oui avec fetch|Oui avec un cookie|*Il faut encore vérifier le contenu
Le statut indique le résultat HTTP. Le schéma décrit les données nécessaires à la page.
? Dans le projet JWT, le renouvellement répond 503. Quelle réaction convient ?
Effacer la session et afficher un mot de passe incorrect|*Signaler une indisponibilité du service|Relancer indéfiniment|Considérer la personne comme connectée
Une panne du service ne permet pas de conclure que les identifiants sont invalides.
