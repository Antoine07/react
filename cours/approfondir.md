## useEffect · Arrêter de compter pendant une pause
Un effet peut inscrire une fonction auprès du navigateur pour recevoir un événement. Sa fonction de nettoyage retire cette inscription. Vous pouvez ainsi interrompre l’écoute tout en conservant le nombre de reconnexions déjà observées.

Simulez une reconnexion, mettez l’écoute en pause, puis simulez-en une autre. Le compteur doit rester à **1**.

@demo 8

Le navigateur signale une reconnexion avec l’événement `online`. L’effet commence à écouter ce signal quand `listening` vaut vrai.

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

Les deux `return` ont des rôles différents. Le premier empêche de démarrer l’écoute pendant la pause. Le second fournit à React la fonction qui arrête l’écoute précédente.

Sans `removeEventListener`, le compteur continue pendant la pause. À la reprise, deux fonctions peuvent compter la même reconnexion.

<details><summary>Pour aller plus loin · useLayoutEffect et useEffectEvent</summary>

| Hook | Quand le choisir ? | Exemple |
|---|---|---|
| `useEffect` | Le composant doit suivre un événement du navigateur. | Compter les retours en ligne et arrêter l’écoute pendant la pause. |
| `useLayoutEffect` | Il faut mesurer un élément et corriger sa position avant que le navigateur l’affiche. | Une bulle « Connexion rétablie » dépasserait du haut de l’écran. Mesurez-la et placez-la sous le bouton avant qu’elle apparaisse. |
| `useEffectEvent` | Une fonction appelée depuis un effet doit lire une valeur récente sans relancer l’effet quand cette valeur change. | Le formateur change de langue. La prochaine alerte doit utiliser la nouvelle langue sans interrompre l’écoute. Ce Hook est disponible à partir de React 19.2 dans le projet Vite. |

</details>

[Le nettoyage d’un effet](https://fr.react.dev/reference/react/useEffect)

## Choisir les dépendances de useMemo
Les dépendances d’un calcul sont les valeurs réactives qu’il utilise. Dans cet exemple, le filtre lit le texte de la recherche. Afficher les scores change le contenu des cartes et laisse le filtre intact.

Tapez « Lin » puis affichez les scores. La même carte reste visible.

@demo 11

```jsx
const visibleStudents = React.useMemo(() => {
  const term = query.trim().toLowerCase()
  return students.filter(student => student.name.toLowerCase().includes(term))
}, [query])
```

Le filtre dépend du texte `query`. La liste `students` est fixe dans cet exemple. Afficher les scores ne change aucune de ces données. React peut donc réutiliser le résultat.

Avec `[]`, le calcul garderait le résultat initial même après une nouvelle saisie. Si la liste vient du parent, le calcul doit suivre `[students, query]`.

<details><summary>Et si l’application ralentit pendant la saisie ?</summary>

| Hook | Cas d’usage | Point à vérifier |
|---|---|---|
| `useMemo` | Réutiliser un tri coûteux quand seul l’affichage change. | Le calcul doit rester correct même si React le refait. |
| `useCallback` | Fournir la même fonction de sélection à une carte optimisée avec `memo`. | Si les autres props changent aussi, la carte peut quand même être rendue à nouveau. |
| `useTransition` | Donner la priorité à la saisie pendant le changement d’un onglet lourd. | Gardez la mise à jour du texte saisi en dehors de la transition. |
| `useDeferredValue` | Laisser un graphique afficher brièvement les anciens résultats pendant que le champ affiche déjà la nouvelle saisie. | Liez le champ à `query` et le graphique à la valeur différée. Les requêtes réseau peuvent toujours partir à chaque frappe. |

</details>

[Réutiliser un calcul](https://fr.react.dev/reference/react/useMemo)

## Suivre l’envoi d’un formulaire avec useFormStatus
`useFormStatus` permet à un composant placé dans un formulaire de savoir si une soumission est en cours. Ici, le bouton d’inscription affiche « Envoi… » et se désactive pendant que le serveur prépare la confirmation.

@demo 12

`SubmitButton` se trouve dans le formulaire. `useFormStatus` lui indique si un envoi est en cours.

```jsx
function SubmitButton() {
  const { pending } = ReactDOM.useFormStatus()
  return <button type="submit" disabled={pending}>
    {pending ? 'Envoi…' : 'Inscrire'}
  </button>
}
```

Quand `pending` vaut vrai, le bouton affiche « Envoi… » et bloque un second clic. Le formulaire utilise `useActionState` pour garder le dernier message reçu.

```jsx
const [message, submit, pending] = React.useActionState(registerStudent, '')
```

<details><summary>Comment transposer cet exemple au projet Vite ?</summary>

Dans Vite, importez `useActionState` depuis `react` et `useFormStatus` depuis `react-dom`. Le [formulaire de connexion du jour 3](session.html#2) utilise `onSubmit`. Il gère lui-même l’attente avec `useState`.

| Hook | Cas d’usage | Erreur à éviter |
|---|---|---|
| `useActionState` | Conserver le message renvoyé par l’inscription. | Le premier paramètre de l’action est l’état précédent. Les données du formulaire arrivent en deuxième. |
| `useFormStatus` | Désactiver un bouton enfant pendant l’envoi. | Un bouton placé hors du formulaire ne peut pas lire son état avec ce Hook. |
| `useOptimistic` | Afficher immédiatement « Ada · en attente » pendant l’enregistrement. | En cas de refus, revenez à la liste confirmée et montrez le message d’erreur. |

</details>

[Référence de useFormStatus en anglais](https://react.dev/reference/react-dom/hooks/useFormStatus)

## useSyncExternalStore · Afficher les places restantes
`useSyncExternalStore` permet à React de lire une donnée conservée en dehors du composant et de s’abonner à ses changements. Dans cet exemple, le service de réservation gère le nombre de places disponibles.

@demo 13

```jsx
const available = React.useSyncExternalStore(subscribe, getSnapshot)
```

`getSnapshot` lit le nombre actuel. `subscribe` permet à React d’être prévenu quand ce nombre change.

```js
function reserveSeat() {
  if (seats === 0) return
  seats -= 1
  events.dispatchEvent(new Event('change'))
}
```

La réservation retire une place, puis envoie le signal `change`. React relit alors la valeur. Sans ce signal, le nombre affiché peut rester à 2.

<details><summary>Deux autres Hooks utiles aux auteurs de bibliothèques</summary>

| Hook | Cas d’usage | Erreur à éviter |
|---|---|---|
| `useSyncExternalStore` | Lire le nombre de places géré en dehors de React. | Si la lecture renvoie un objet, conservez la même référence tant que les données ne changent pas. |
| `useDebugValue` | Afficher la valeur de `useSeats` dans React DevTools pendant le développement. | Ce Hook n’ajoute aucun texte à la page. Ici, `<output>` affiche le nombre pour le formateur. |
| `useInsertionEffect` | Permettre à une bibliothèque de styles d’insérer ses règles avant les mesures de mise en page. | Pour mesurer un élément, utilisez `useLayoutEffect`. Pour appliquer le style du cours, importez simplement le fichier CSS. |

</details>

[Lire une donnée externe](https://fr.react.dev/reference/react/useSyncExternalStore)

## Versions et imports
Dans un fichier HTML du cours, `React.useState` accède à une propriété de l’objet `React`. Dans un module Vite, `import { useState } from 'react'` vous permet d’appeler directement `useState`. Les deux écritures utilisent le même Hook.

**Dans les fichiers HTML** — Le premier compteur utilise uniquement le DOM. Les démos React utilisent React et React DOM 19.3.1 en mode développement. Le [premier fichier React](react-html.html#1) utilise `createElement`. Le [fichier suivant](jsx.html#2) introduit JSX.

**Dans Vite** — Importez les Hooks depuis `react`. `useFormStatus` vient de `react-dom`. Vérifiez les versions disponibles dans `package.json`.

- [`useFormState`](https://react.dev/blog/2024/12/05/react-19) est l’ancien nom déprécié de `useActionState`. Utilisez ce dernier dans les nouveaux exemples.
- `use` lit une promesse ou un contexte. Cette API peut être appelée sous condition dans un composant ou un Hook. Les règles habituelles des Hooks restent valables pour `useState`, `useEffect` et les autres.
- Avec TanStack Router, `articleRoute.useParams()` lit [l’identifiant dans l’adresse](intro-tanstack-router.html#4).
- `useStudents` appartient au projet. [Créer ses propres Hooks](guide-hooks.html#3).

[Hooks de React](https://react.dev/reference/react/hooks) · [Hooks de React DOM](https://react.dev/reference/react-dom/hooks) · [API use](https://react.dev/reference/react/use) · [React 19.2](https://react.dev/blog/2025/10/01/react-19-2)

## Préserver ou réinitialiser une saisie
React conserve l’état d’un composant tant qu’il occupe la même position dans l’arbre. Un composant qui renvoie `null` peut donc conserver son état. Si son parent le retire de l’arbre, React supprime aussi son état.

Tapez « Lin » dans A et B. Masquez les champs puis réaffichez-les. **A garde « Lin ». B est vide.**

@demo 7

**A reste dans l’arbre.** Le parent affiche toujours le composant.

```jsx
<StudentPanel label="A · Reste monté" visible={visible} />
```

```jsx
const [query, setQuery] = React.useState('')
if (!visible) return null
```

Le composant peut renvoyer `null` pour ne rien afficher. React conserve sa saisie.

**B quitte l’arbre.** Le parent retire tout le composant quand `visible` vaut faux.

```jsx
{visible && <StudentPanel label="B · Est retiré" visible={true} />}
```

Quand B revient, il démarre avec une saisie vide. Avec `<StudentPanel label="B" visible={visible} />`, il resterait dans l’arbre et garderait « Lin » comme A.

[Préserver et réinitialiser l’état](https://fr.react.dev/learn/preserving-and-resetting-state)
