# 11 | Les types utilitaires | Dériver les données d’une fiche publique ou d’un formulaire depuis un seul modèle.
## Quel sous-ensemble afficher ?
```ts
type Product = { id: number; title: string; price: number }
type Label = Pick<Product, 'title' | 'price'>
type Draft = Omit<Product, 'id'>
type Changes = Partial<Draft>
```

`Pick` garde les propriétés indiquées. `Omit` les exclut. `Partial` rend chaque propriété facultative, pratique quand seul le prix change.

**Erreur à éviter** — Affecter un objet complet à une variable de type `Label` ne supprime pas ses autres propriétés. Construisez explicitement les données que vous envoyez.

## Figer une vue et décrire un dictionnaire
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

## Qui choisit T ?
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

`dispatch({ type: 'add' })` est incomplet. TypeScript le détecte avant le clic. Si l’état est un tableau, renvoyez un nouveau tableau pour que React puisse observer le changement.

# 14 | Zustand et TypeScript | Partager une préférence entre deux composants sans perdre le type des actions.
## Décrire les données et les actions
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

Le bouton lit une fonction et le résumé lit un booléen. Chaque sélecteur conserve le type de la propriété choisie.

[Guide TypeScript de Zustand](https://zustand.docs.pmnd.rs/learn/guides/beginner-typescript)

# 15 | TanStack Query et TypeScript | Déduire le type des données d’une requête et représenter l’attente.
## Où déclarer le type des données ?
```ts
import { z } from 'zod'

const Names = z.array(z.string())

async function getNames(): Promise<string[]> {
  const response = await fetch('/api/names')
  if (!response.ok) throw new Error('Lecture impossible')
  return Names.parse(await response.json())
}
```

Une fonction qui vérifie sa réponse donne une base fiable à `useQuery`. La clé de requête identifie les données mises en cache. Si un filtre modifie le résultat, incluez-le dans cette clé.

## Quand peut-on lire data ?
```tsx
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
const page = <QueryClientProvider client={client}>
  <NamesList />
</QueryClientProvider>
```

[TypeScript avec TanStack Query](https://tanstack.com/query/latest/docs/framework/react/typescript)

# 16 | Une route Express en TypeScript | Vérifier les paramètres d’une requête et préciser le contenu d’une réponse.
## Un paramètre d’URL arrive sous forme de texte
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

## Comment choisir le statut ?
| Demande | Décision |
|---|---|
| `/pages/abc` | `400` car le numéro est illisible |
| `/pages/99` si la page manque | `404` car la ressource est absente |
| `/pages/3` si elle existe | `200` avec les données |

**Erreur à éviter** — `Number('3.5')` produit un nombre, mais la page 3,5 n’existe pas. Définissez les valeurs autorisées avant de chercher une ressource. Déclarer le type du corps de réponse ne valide pas les entrées de l’utilisateur.
