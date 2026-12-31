## Fiche de révision · L’architecture
Les listes « À lire » et « À offrir » utilisent la même recherche. Vous tapez « Du » dans la première. Qu’est-ce que les deux listes partagent ?

- Une fonction calcule les résultats. Un composant les affiche.
- Un Hook personnalisé permet de réutiliser le code de recherche.
- Un reducer calcule le prochain état à partir de l’état actuel et d’une action.

**À l’oral** — Pourquoi deux champs qui utilisent le même Hook peuvent-ils contenir des textes différents ?
? Deux cartes appellent chacune useSearch, qui crée son propre état avec useState. Qu’obtient-on ?
Un état unique|*La même logique de recherche et deux saisies indépendantes|Le même nœud DOM|Une requête dédupliquée automatiquement
Un Hook personnalisé permet de réutiliser une logique. Chaque appel possède ses propres Hooks internes.
? Dans le tableau de bord du jour 4, où envoyer la requête de validation après un clic ?
Dans le reducer|Pendant le rendu|Dans le calcul du total|*Dans le gestionnaire fourni par le Hook
Le gestionnaire agit en réponse au clic. Le reducer calcule uniquement les transitions.
? Que retourne un reducer après une validation ?
*Le prochain état complet|Uniquement la propriété modifiée|Un composant|Une promesse HTTP
Le retour remplace l’état. Recopiez les propriétés qui restent nécessaires.
? Quel module change si le préfixe de l’API devient /v2 ?
Counter.jsx|Le filtre pur|*Le client HTTP|Le test de tri
L’adaptateur regroupe la construction des chemins réseau.
? Comment vérifier une refactorisation ?
Ajouter trois fonctionnalités|*Rejouer les mêmes scénarios avant et après|Changer le jeu de données à chaque essai|Compter les fichiers
Une vérification comparable permet de repérer les changements de comportement.
? Une recherche saisie disparaît au retour d’une fiche. Où conserver sa valeur pour la retrouver ?
Dans une variable locale du rendu|Dans la carte de chaque étudiant|*Dans le composant qui reste monté au-dessus des routes|Dans le gestionnaire du clic
La liste est démontée quand la fiche s’ouvre. Le parent commun reste monté pendant la navigation et conserve la saisie.
? Quelle valeur useCallback permet-il de conserver entre deux rendus ?
Le résultat du filtre|*Une fonction|Le titre du navigateur|Un élément HTML
React peut fournir la même fonction tant que ses dépendances ne changent pas.
