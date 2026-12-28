## Fiche de révision · Les interactions
- À chaque rendu du même composant, les appels à `useState` doivent se suivre dans le même ordre.
- Un champ contrôlé lit `value` et remonte les changements.
- Une référence donne accès au DOM après le commit.
- Un effet synchronise une ressource externe et peut renvoyer un nettoyage.
- Un schéma Zod décrit les valeurs admises. React Hook Form relie les champs au schéma.

**À l’oral** — Pourquoi changer le thème ne devrait-il pas relancer un tri ? À quel moment valider une inscription ?
? Quelle paire rend une saisie contrôlée et modifiable ?
defaultValue et key|ref et id|*value et onChange qui met à jour l’état|value et readOnly
Le gestionnaire doit répercuter la valeur du champ dans l’état utilisé au rendu.
? Quel outil convient pour rendre le focus à un champ ?
*Une référence et focus()|Une seconde liste|Un changement de clé|Un délai arbitraire
Une référence permet de retrouver le nœud après le commit et de le cibler dans le gestionnaire.
? Un compteur appelle useState une fois quand il est fermé et deux fois quand il est ouvert. Que faut-il changer ?
Déplacer le second appel dans le clic|*Placer les deux appels avant le retour conditionnel|Utiliser deux boutons|Ignorer le premier rendu
React retrouve chaque état grâce à la position de son appel. Le composant doit appeler les deux Hooks dans le même ordre à chaque rendu.
? Deux champs de recherche identiques sont montés. Comment relier chacun à son étiquette ?
*Un useId par instance et la même valeur dans htmlFor et id|Une clé de liste|Le même id fixe partout|Un useEffect par frappe
Chaque étiquette cible son propre champ. Vérifiez le focus en cliquant successivement sur les deux libellés.
? Quand un compteur passe en pause, que doit faire le nettoyage ?
Mettre le compteur à zéro|*Arrêter l’intervalle précédent|Créer un intervalle plus lent|Modifier le DOM
clearInterval empêche le navigateur de continuer à compter pendant la pause.
? Une liste fixe est filtrée par query. Quel tableau suffit pour mémoriser ce calcul ?
[]|[dark]|*[query]|[setQuery]
La saisie est la seule donnée variable utilisée dans le calcul.
? Le schéma attend un nombre mais le champ fournit la chaîne « 18 ». Quelle option de register utiliser ?
disabled|*valueAsNumber|readOnly|placeholder
valueAsNumber permet de lire la valeur numérique du champ avant validation.
