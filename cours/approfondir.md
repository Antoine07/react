## useEffect · Quand faut-il arrêter d’écouter ?
Le formateur veut compter les reconnexions pendant un cours en ligne et ignorer celles qui surviennent pendant la pause. **Comment dire au navigateur quand commencer et quand arrêter de les compter ?**

### 1. Essayez avant de lire le code

Quand le navigateur détecte un retour en ligne, il envoie un signal appelé `online`. Le bouton « Simuler une reconnexion » envoie ce même signal dans la démo. Vous pouvez garder votre connexion Internet.

@demo 8

1. Cliquez sur **Simuler une reconnexion**. Le compteur passe de 0 à **1**.
2. Cliquez sur **Arrêter l’écoute**, puis simulez une reconnexion. Le compteur reste à **1**.
3. Cliquez sur **Reprendre l’écoute**, puis simulez une dernière reconnexion. Le compteur passe à **2**.

Le bouton de simulation envoie toujours le même signal. Le navigateur le transmet aux fonctions qui se sont inscrites pour le recevoir. **Ici, le rôle de `useEffect` est d’inscrire et de retirer la fonction qui compte les reconnexions.**

### 2. Qui fait quoi ?

`count` mémorise le nombre affiché. `listening` vaut `true` quand le formateur veut compter les reconnexions et `false` pendant la pause. Le bouton « Arrêter l’écoute » inverse cette valeur avec `setListening(!listening)`. Voici la partie du composant qui réagit à ce changement.

```jsx
const [listening, setListening] = React.useState(true)
const [count, setCount] = React.useState(0)

React.useEffect(() => {
  if (!listening) return

  function handleOnline() {
    setCount(previous => previous + 1)
  }

  window.addEventListener('online', handleOnline)
  return () => window.removeEventListener('online', handleOnline)
}, [listening])
```

- **Au démarrage**, `listening` vaut `true`. Après le premier affichage, `useEffect` exécute son code. `addEventListener` demande au navigateur d’appeler `handleOnline` chaque fois qu’il reçoit le signal `online`.
- **À chaque reconnexion**, le navigateur appelle `handleOnline`. Cette fonction ajoute 1 au compteur. React affiche le nouveau nombre. Comme `listening` n’a pas changé, l’effet ne réinstalle rien.
- **À la pause**, `listening` passe à `false`. React exécute d’abord le nettoyage de l’effet précédent. `removeEventListener` retire la fonction enregistrée. Ensuite, le nouvel effet s’arrête à la ligne `if (!listening) return`.
- **À la reprise**, `listening` repasse à `true`. React relance l’effet et la fonction est à nouveau enregistrée.

### 3. Pourquoi y a-t-il deux `return` ?

`if (!listening) return` signifie « on est en pause, je m’arrête ici ».

`return () => window.removeEventListener(...)` donne à React **une fonction à appeler plus tard**. Cette fonction retire l’écoute. C’est ce qu’on appelle le **nettoyage** de l’effet. React appelle aussi cette fonction si le composant disparaît de la page.

**Pourquoi ne pas appeler `addEventListener` directement dans le composant ?** Chaque mise à jour du compteur relancerait la fonction du composant et ajouterait une nouvelle écoute. Une seule reconnexion finirait par compter plusieurs fois.

**Et les crochets ?** `[listening]` indique à React quelle valeur surveiller pour relancer l’effet. Avec `[]`, changer `listening` ne relancerait pas l’effet. Le bouton de pause changerait de texte et le compteur continuerait à avancer.

### 4. Provoquez l’erreur

Dans « Modifier le code et tester », supprimez uniquement la ligne contenant `removeEventListener`. Cliquez sur « Exécuter » et refaites les trois étapes.

| Une simulation à chaque étape | Avec nettoyage | Sans nettoyage |
|---|---|---|
| Au démarrage | 1 | 1 |
| Pendant la pause | 1 | 2 |
| Après la reprise | 2 | 4 |

**Pourquoi passer de 2 à 4 en un clic ?** La première fonction est restée enregistrée pendant la pause. À la reprise, une deuxième fonction s’ajoute. Le navigateur appelle les deux pour le même signal. Chacune ajoute 1.

Cliquez sur **Réinitialiser** pour retrouver la version corrigée et repartir de zéro.

<details><summary>Pour aller plus loin · useLayoutEffect et useEffectEvent</summary>

| Hook | Quand le choisir ? | Exemple |
|---|---|---|
| `useEffect` | Le composant doit suivre un événement du navigateur. | Compter les retours en ligne et arrêter l’écoute pendant la pause. |
| `useLayoutEffect` | Il faut mesurer un élément et corriger sa position avant que le navigateur l’affiche. | Une bulle « Connexion rétablie » dépasserait du haut de l’écran. Mesurez-la et placez-la sous le bouton avant qu’elle apparaisse. |
| `useEffectEvent` | Une fonction appelée depuis un effet doit lire une valeur récente sans relancer l’effet quand cette valeur change. | Le formateur change de langue. La prochaine alerte doit utiliser la nouvelle langue sans interrompre l’écoute. Ce Hook est disponible à partir de React 19.2 dans le projet Vite. |

</details>

## useMemo · Quand faut-il refaire le filtre ?
Le formateur cherche Lin puis veut voir son score. La saisie détermine **qui apparaît**. Le bouton détermine **ce qu’on affiche à côté du nom**.

1. Tapez « Lin ». Seul son nom reste visible.
2. Cliquez sur **Voir les scores**. Vous lisez « Lin · 0 / 5 ».
3. Remplacez « Lin » par « Ada ». Vous lisez « Ada · 2 / 5 ».

@demo 11

### Que garde React en mémoire ?

`filter` renvoie les étudiants dont le nom contient le texte saisi. `useMemo` peut réutiliser cette liste au rendu suivant si la recherche est identique.

```jsx
const visibleStudents = React.useMemo(() => {
  const term = query.trim().toLowerCase()
  return students.filter(student => student.name.toLowerCase().includes(term))
}, [query])
```

- **Une frappe** change `query`. React refait le filtre.
- **Un clic sur le bouton** change `showScores`. Le filtre ne lit jamais cette valeur. React peut donc réutiliser la liste et simplement afficher les scores.
- **Pourquoi seulement `[query]` ?** Ici, `students` est une constante définie hors du composant. Si la liste venait d’une prop, il faudrait écrire `[students, query]` pour tenir compte des nouvelles données.

**Erreur à essayer** — Remplacez `[query]` par `[]` puis cliquez sur **Exécuter**. Tapez « Lin ». Le champ change, mais Ada reste visible. React réutilise le résultat du premier calcul, effectué avec un champ vide. **Réinitialisez** pour retrouver le filtre.

**Dans le projet** — Pour deux étudiants, gardez le [filtre simple](guide-hooks.html#2). Cet exemple permet de comprendre les dépendances. Avant d’ajouter `useMemo` pour accélérer une page, mesurez le temps du calcul.

<details><summary>Et si l’application ralentit pendant la saisie ?</summary>

| Hook | Cas d’usage | Point à vérifier |
|---|---|---|
| `useMemo` | Réutiliser un tri coûteux quand seul l’affichage change. | Le calcul doit rester correct même si React le refait. |
| `useCallback` | Fournir la même fonction de sélection à une carte optimisée avec `memo`. | Si les autres props changent aussi, la carte peut quand même être rendue à nouveau. |
| `useTransition` | Donner la priorité à la saisie pendant le changement d’un onglet lourd. | Gardez la mise à jour du texte saisi en dehors de la transition. |
| `useDeferredValue` | Laisser un graphique afficher brièvement les anciens résultats pendant que le champ affiche déjà la nouvelle saisie. | Liez le champ à `query` et le graphique à la valeur différée. Les requêtes réseau peuvent toujours partir à chaque frappe. |

</details>

## useFormStatus · Pourquoi le bouton affiche-t-il « Envoi… » ?
Le formateur inscrit Ada à un atelier. Pendant l’attente, il doit voir que la demande est en cours et ne pas pouvoir cliquer deux fois.

1. Tapez « Ada » puis cliquez sur **Inscrire**.
2. Le bouton affiche **Envoi…** et devient inactif pendant un peu plus d’une seconde.
3. Quand « Inscription confirmée pour Ada. » apparaît, le bouton redevient disponible. Envoyez ensuite le champ vide pour obtenir « Saisissez un nom. ».

@demo 12

Cette démonstration utilise **React 19**. Une minuterie simule la réponse du serveur. Aucune inscription n’est enregistrée.

### Comment le bouton sait-il que le formulaire travaille ?

Dans `Registration`, `useActionState` fournit le dernier message, la fonction `submit` à passer au formulaire et un indicateur d’attente.

```jsx
const [message, submit, pending] = React.useActionState(registerStudent, '')
```

Quand on valide `<form action={submit}>`, React appelle `registerStudent` avec le message précédent puis les données du formulaire. `formData.get('name')` lit le champ qui porte `name="name"`. Le texte renvoyé par la fonction devient le nouveau `message`.

Le bouton se trouve **dans** le formulaire. `useFormStatus` lui permet de lire directement l’état de l’envoi.

```jsx
function SubmitButton() {
  const { pending } = ReactDOM.useFormStatus()
  return <button type="submit" disabled={pending}>
    {pending ? 'Envoi…' : 'Inscrire'}
  </button>
}
```

Ici, `pending` vaut `true` pendant l’attente et `false` après la réponse. Le formulaire s’en sert pour protéger la saisie, le bouton pour bloquer un deuxième clic.

**Erreur à éviter** — Si vous appelez `useFormStatus` dans `Registration`, il ne voit pas le formulaire que ce composant crée. Il cherche un formulaire **au-dessus** de lui. Gardez l’appel dans `SubmitButton` ou transmettez au bouton le `pending` fourni par `useActionState`.

<details><summary>Comment transposer cet exemple au projet Vite ?</summary>

Dans Vite, importez `useActionState` depuis `react` et `useFormStatus` depuis `react-dom`. Le [formulaire de connexion du jour 3](session.html#2) utilise `onSubmit`. Il gère lui-même l’attente avec `useState`.

| Hook | Cas d’usage | Erreur à éviter |
|---|---|---|
| `useActionState` | Conserver le message renvoyé par l’inscription. | Le premier paramètre de l’action est l’état précédent. Les données du formulaire arrivent en deuxième. |
| `useFormStatus` | Désactiver un bouton enfant pendant l’envoi. | Un bouton placé hors du formulaire ne peut pas lire son état avec ce Hook. |
| `useOptimistic` | Afficher immédiatement « Ada · en attente » pendant l’enregistrement. | En cas de refus, revenez à la liste confirmée et montrez le message d’erreur. |

</details>

## useSyncExternalStore · Comment React apprend-il qu’une place a été prise ?
Un atelier dispose de deux places. Un système de réservation écrit en JavaScript tient le compte. React doit afficher le nombre de places qu’il reste dans ce système.

1. Cliquez sur **Réserver une place**. Le nombre passe de **2** à **1**.
2. Cliquez à nouveau. Il reste **0** place et le bouton affiche **Complet**.
3. Ouvrez l’éditeur pour repérer les deux lignes de `reserveSeat` qui modifient le nombre puis annoncent le changement.

@demo 13

### Pourquoi faut-il annoncer le changement ?

`seats` est une variable définie en dehors de React. La ligne `seats -= 1` modifie sa valeur. À elle seule, cette affectation ne demande aucun nouvel affichage à React.

```js
function reserveSeat() {
  if (seats === 0) return
  seats -= 1
  events.dispatchEvent(new Event('change'))
}
```

Le signal `change` prévient les fonctions qui se sont inscrites pour le recevoir. Le Hook relie ce signal à la lecture du nombre de places.

```jsx
const available = React.useSyncExternalStore(subscribe, getSnapshot)
```

- `getSnapshot()` répond à la question « Combien reste-t-il de places maintenant ? ». Au départ, il renvoie `2`.
- `subscribe(notify)` inscrit la fonction `notify` fournie par React. Elle sera appelée à chaque signal `change`. La fonction renvoyée par `subscribe` retire cette écoute quand elle devient inutile.
- Au premier clic, React reçoit le signal, relit la valeur et affiche **1**.

**Erreur à essayer** — Supprimez la ligne `events.dispatchEvent(new Event('change'))`, cliquez sur **Exécuter** puis réservez une place. La variable passe à 1, mais l’écran affiche toujours 2. Cliquez sur **Réinitialiser** pour rétablir le signal.

**Quand l’utiliser ?** Ici, le système est simulé dans la page. En pratique, ce Hook sert quand une autre bibliothèque détient déjà la donnée et peut signaler ses changements. Si votre composant gère seul les places, `useState` suffit.

<details><summary>Deux autres Hooks utiles aux auteurs de bibliothèques</summary>

| Hook | Cas d’usage | Erreur à éviter |
|---|---|---|
| `useSyncExternalStore` | Lire le nombre de places géré en dehors de React. | Si la lecture renvoie un objet, conservez la même référence tant que les données ne changent pas. |
| `useDebugValue` | Afficher la valeur de `useSeats` dans React DevTools pendant le développement. | Ce Hook n’ajoute aucun texte à la page. Ici, `<output>` affiche le nombre pour le formateur. |
| `useInsertionEffect` | Permettre à une bibliothèque de styles d’insérer ses règles avant les mesures de mise en page. | Pour mesurer un élément, utilisez `useLayoutEffect`. Pour appliquer le style du cours, importez simplement le fichier CSS. |

</details>

## Versions et imports
**Dans les fichiers HTML** — Les cinq compteurs et les démonstrations du guide et des compléments utilisent React 18.3.1, sauf le [formulaire de la fiche 3](approfondir.html#3) qui embarque React 19.2.8. Dans les éditeurs, écrivez par exemple `React.useState`.

**Dans Vite** — Le corrigé utilise React 19.2.8. Importez les Hooks depuis `react`, sauf `useFormStatus` qui vient de `react-dom`. `useActionState` et `useOptimistic` sont disponibles en version stable depuis React 19, `useEffectEvent` depuis 19.2.

- [`useFormState`](https://react.dev/blog/2024/12/05/react-19) est l’ancien nom déprécié de `useActionState`. Utilisez ce dernier dans les nouveaux exemples.
- `use` lit une promesse ou un contexte. Cette API peut être appelée sous condition dans un composant ou un Hook. Les règles habituelles des Hooks restent valables pour `useState`, `useEffect` et les autres.
- `useParams` vient de React Router. [Lire une URL](api.html#2).
- `useStudents` appartient au projet. [Créer ses propres Hooks](patterns.html#2).

[Hooks de React](https://react.dev/reference/react/hooks) · [Hooks de React DOM](https://react.dev/reference/react-dom/hooks) · [API use](https://react.dev/reference/react/use) · [React 19.2](https://react.dev/blog/2025/10/01/react-19-2)

## Masquer un champ ou retirer son composant ?
Un formateur saisit « Lin » dans deux champs, masque les champs puis les fait réapparaître. Dans lequel la recherche sera-t-elle conservée ?

1. Tapez **Lin** dans A et dans B.
2. Cliquez sur **Masquer les champs**, puis sur **Réafficher les champs**.
3. Comparez les valeurs. Recommencez en remplaçant « Lin » par « Ada ».

@demo 7

**Résultat.** A retrouve la saisie. B revient à une chaîne vide. Chaque champ appartient à une instance de `StudentPanel` qui conserve sa propre valeur `query`.

### A · Le composant reste à la même place

```jsx
<StudentPanel label="A · Reste monté" visible={visible} />
```

Le parent garde `StudentPanel` dans le rendu. À chaque passage, le composant appelle son Hook puis décide s’il doit afficher le champ.

```jsx
const [query, setQuery] = React.useState('')
if (!visible) return null
```

`return null` signifie que ce composant n’affiche rien pour le moment. React conserve son état. Quand le champ revient, `value={query}` lui redonne « Lin ».

### B · Le parent retire le composant

```jsx
{visible && <StudentPanel label="B · Est retiré" visible={true} />}
```

Quand `visible` vaut `false`, le parent retire cette instance de `StudentPanel`. React la **démonte** et supprime son état local. À la réouverture, React crée une nouvelle instance. Son premier appel à `useState('')` lui donne une saisie vide.

**À vous.** Dans l’éditeur, remplacez la ligne du champ B par `<StudentPanel label="B" visible={visible} />`. Relancez la démo puis refaites l’essai. Les deux champs doivent conserver leur saisie.

**Lien avec le projet.** Pour retrouver un filtre quand on revient d’une fiche, placez sa valeur dans un parent qui reste monté pendant la navigation. Vous le ferez dans [l’atelier 20](recherche.html#2).

[Revoir l’ordre des appels](guide-hooks.html#3) · [Préserver et réinitialiser l’état dans React](https://fr.react.dev/learn/preserving-and-resetting-state)
