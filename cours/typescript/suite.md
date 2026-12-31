# 11 | Les types utilitaires | Dériver les données d’une fiche publique ou d’un formulaire depuis un seul modèle.
## Dériver un type à partir d’un objet
Les types utilitaires de TypeScript vous permettent d’adapter un modèle existant à un nouvel usage. Pour un produit, l’étiquette affiche le titre et le prix. Le formulaire de création accepte toutes les propriétés sauf l’identifiant attribué par le serveur.

```ts
type Product = { id: number; title: string; price: number }
type Label = Pick<Product, 'title' | 'price'>
type Draft = Omit<Product, 'id'>
type Changes = Partial<Draft>
```

Avec `Pick`, l’étiquette garde uniquement `title` et `price`. Avec `Omit`, le formulaire reçoit tout sauf `id`, donc aussi la future description. Avec `Partial`, vous pouvez envoyer une modification limitée à `{ price: 9 }`.

**Erreur à éviter** — Affecter un objet complet à une variable de type `Label` ne supprime pas ses autres propriétés. Construisez explicitement les données que vous envoyez.

## Comment détecter un tarif manquant ?
Vous vendez deux formats à 8 € et 12 €. Si vous ajoutez `'medium'` à `Size`, vous voulez que TypeScript vous rappelle de fixer son prix. Observez le rôle de `Record`.

```ts
type Snapshot = Readonly<Product>
type Size = 'small' | 'large'
const prices: Record<Size, number> = { small: 8, large: 12 }

function summarize(product: Product) {
  return { text: product.title, total: product.price }
}
type Summary = ReturnType<typeof summarize>
```

`Readonly` empêche les réaffectations au premier niveau. `Record` exige ici un prix pour chaque taille. `ReturnType` récupère le résultat d’une fonction sans répéter ses propriétés.

[Référence des types utilitaires](https://www.typescriptlang.org/docs/handbook/utility-types.html)

# 12 | Composants génériques | Conserver le type de l’objet sélectionné dans une interface réutilisable.
## Un même composant pour plusieurs données
Un composant générique peut recevoir un livre ou une ville sans perdre le type de l’objet choisi. Le parent décide comment produire son libellé et comment traiter le clic.

```tsx
type ChoiceProps<T> = {
  item: T
  label: (item: T) => string
  onPick: (item: T) => void
}

function Choice<T>({ item, label, onPick }: ChoiceProps<T>) {
  return <button onClick={() => onPick(item)}>{label(item)}</button>
}
```

Le composant ignore la structure de `item`. Le parent fournit une fonction de présentation. Le même `T` relie la donnée, son libellé et la fonction appelée au clic.

## Déduire le type depuis une prop
Le bouton ci-dessous affiche « Dune ». Au clic, la console affiche le nombre de pages. La prop `item` suffit à préciser le type de `book` dans les deux fonctions.

```tsx
<Choice
  item={{ title: 'Dune', pages: 800 }}
  label={book => book.title}
  onPick={book => console.log(book.pages)}
/>
```

TypeScript déduit la forme du livre depuis `item`. Si le parent transmet une ville, les fonctions reçoivent une ville. Pour rendre une liste, prévoyez aussi une clé stable pour chaque élément.

**Piège TSX** — Dans une fonction fléchée générique, écrivez `const identity = <T,>(value: T) => value`. La virgule évite la confusion avec une balise JSX.

# 13 | useReducer et les actions | Relier chaque action aux seules données dont elle a besoin.
## Quelle action vient de se produire ?
Pour ajouter des points, il faut préciser combien. Pour remettre le score à zéro, le nom de l’action suffit. Donnons à chaque action la forme dont elle a besoin.

```ts
type Action =
  | { type: 'add'; amount: number }
  | { type: 'reset' }

function reducer(total: number, action: Action): number {
  switch (action.type) {
    case 'add': return total + action.amount
    case 'reset': return 0
    default: {
      const missing: never = action
      return missing
    }
  }
}
```

`amount` existe seulement pour `add`. Quand tous les cas sont couverts, aucune valeur ne reste possible dans `default`. C’est le sens de `never`. Ajoutez une action sans écrire son cas et l’affectation signale l’oubli.

## Comment déclencher une action ?
Le score démarre à zéro. Le bouton doit lui ajouter cinq points. Regardez la valeur envoyée par `dispatch` et cherchez quelle branche du reducer va la recevoir.

```tsx
function Score() {
  const [total, dispatch] = useReducer(reducer, 0)
  return <>
    <output>{total}</output>
    <button onClick={() => dispatch({ type: 'add', amount: 5 })}>
      Ajouter 5
    </button>
  </>
}
```

Deux clics envoient la même action. Le reducer reçoit d’abord 0, puis 5. Le score atteint **10**. Si vous oubliez `amount` dans `dispatch({ type: 'add' })`, TypeScript signale l’erreur avant le premier clic.

# 14 | Zustand et TypeScript | Partager une préférence entre deux composants sans perdre le type des actions.
## Décrire les données et les actions
Le type d’un store Zustand décrit à la fois ses données et les actions disponibles. Ici, le bouton change la préférence d’affichage et le résumé lit la valeur choisie.

```bash
npm install zustand@5
```

```ts
import { create } from 'zustand'

type Settings = {
  compact: boolean
  toggle: () => void
}

const useSettings = create<Settings>()(set => ({
  compact: false,
  toggle: () => set(state => ({ compact: !state.compact }))
}))
```

Le premier appel fixe le type du store. Le second fournit l’état initial et les actions. `set` reçoit ici une fonction qui calcule la prochaine valeur depuis la précédente.

## Lire seulement ce qui sert
Au départ, `compact` vaut `false`. Vous cliquez sur « Changer de vue ». Le bouton doit-il connaître la valeur actuelle de `compact` pour changer l’affichage ?

```tsx
function LayoutButton() {
  const toggle = useSettings(state => state.toggle)
  return <button onClick={toggle}>Changer de vue</button>
}

function Summary() {
  const compact = useSettings(state => state.compact)
  return <p>{compact ? 'Vue compacte' : 'Vue détaillée'}</p>
}
```

Le bouton lit uniquement la fonction `toggle`. C’est elle qui lit la préférence actuelle et l’inverse. Le résumé reçoit alors `true` et affiche « Vue compacte ». Chaque sélecteur conserve le type de la propriété choisie.

[Guide TypeScript de Zustand](https://zustand.docs.pmnd.rs/learn/guides/beginner-typescript)

# 15 | TanStack Query et TypeScript | Déduire le type des données d’une requête et représenter l’attente.
## Déduire le type d’une requête
TanStack Query déduit le type des données à partir de la fonction de lecture. En vérifiant la réponse avec Zod dans cette fonction, vous pouvez détecter une liste invalide comme `["Ada", 42]` avant de l’afficher.

Dans votre projet Vite TypeScript, installez les deux paquets.

```bash
npm install zod@4 @tanstack/react-query@5
```

Pour essayer cet exemple sans serveur distant, créez `public/names.json` avec le contenu `["Ada", "Lin"]`. Ajoutez la fonction suivante à `src/App.tsx`.

```ts
import { z } from 'zod'

const Names = z.array(z.string())

async function getNames(): Promise<string[]> {
  const response = await fetch('/names.json')
  if (!response.ok) throw new Error('Lecture impossible')
  return Names.parse(await response.json())
}
```

Une fonction qui vérifie sa réponse donne une base fiable à `useQuery`. La clé de requête identifie les données mises en cache. Si un filtre modifie le résultat, incluez-le dans cette clé.

## Afficher les données après la vérification
Au premier rendu, `query.data` peut encore valoir `undefined`. Traitez le chargement et l’erreur avant de lire la liste. Complétez `src/App.tsx` avec le composant suivant.

```tsx
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query'

function NamesList() {
  const query = useQuery({ queryKey: ['names'], queryFn: getNames })
  if (query.isPending) return <p>Chargement…</p>
  if (query.isError) return <p>{query.error.message}</p>
  return <p>{query.data.join(', ')}</p>
}
```

Après ces deux retours, `query.data` est un tableau de chaînes. Le composant doit être placé sous un `QueryClientProvider` qui reçoit un client stable.

```tsx
const client = new QueryClient()
export default function App() {
  return <QueryClientProvider client={client}>
    <NamesList />
  </QueryClientProvider>
}
```

[TypeScript avec TanStack Query](https://tanstack.com/query/latest/docs/framework/react/typescript)

Les trois blocs des deux fiches remplacent le contenu du fichier. La page affiche « Ada, Lin ». Remplacez `"Lin"` par `42` dans le JSON puis rechargez pour vérifier le traitement de l’erreur.

# 16 | Une route Express en TypeScript | Vérifier les paramètres d’une requête et préciser le contenu d’une réponse.
## Un paramètre d’URL arrive sous forme de texte
Express lit les paramètres du chemin sous forme de chaînes. Le paramètre de `/pages/3` vaut donc `'3'`. Avant de calculer le numéro suivant, convertissez cette valeur et vérifiez que le résultat est un entier positif.

Dans le projet du serveur, installez Express et ses types.

```bash
npm install express@5
npm install -D typescript @types/express@5 @types/node
```

```ts
import type { Request, Response } from 'express'

type Result = { page: number } | { message: string }

function readPage(req: Request<{ page: string }>, res: Response<Result>) {
  const page = Number(req.params.page)
  if (!Number.isSafeInteger(page) || page < 1) {
    res.status(400).json({ message: 'Page invalide' })
    return
  }
  res.json({ page })
}
```

Dans `app.get('/pages/:page', readPage)`, Express fournit du texte même pour `/pages/3`. Le type du paramètre décrit la donnée reçue. Le code vérifie ensuite sa valeur.

## Choisir un statut HTTP
La fonction précédente vérifie la forme du numéro. Elle accepte 99 même si le document ne compte que dix pages. Pour distinguer un numéro invalide d’une page absente, il reste à chercher la page dans le document.

| Demande | Décision |
|---|---|
| `/pages/abc` | `400` car le numéro est illisible |
| `/pages/99` si la page manque | `404` car la ressource est absente |
| `/pages/3` si elle existe | `200` avec les données |

**Erreur à éviter** — `Number('3.5')` produit un nombre, mais la page 3,5 n’existe pas. Définissez les valeurs autorisées avant de chercher une ressource. Déclarer le type du corps de réponse ne valide pas les entrées de l’utilisateur.
