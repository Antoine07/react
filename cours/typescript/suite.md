# 11 | Les types utilitaires | Dériver les données d’une fiche publique ou d’un formulaire depuis un seul modèle.
## Quel sous-ensemble afficher ?
L’étiquette d’un produit affiche son titre et son prix. Le formulaire de création demande ces mêmes informations, car le serveur attribue l’identifiant. Si vous ajoutez une description au modèle, laquelle de ces deux vues doit la recevoir ?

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
Une bibliothèque propose de choisir un livre, puis une ville de retrait. Dans les deux cas, le bouton affiche un libellé et transmet l’objet choisi au clic. Comment le réutiliser sans lui apprendre ce qu’est un livre ou une ville ?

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
Le bouton ci-dessous affiche « Dune ». Au clic, la console doit afficher 800. Comment TypeScript sait-il que `book.pages` est un nombre alors que vous n’avez écrit aucun type dans le JSX ?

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
Un bouton permet de passer en vue compacte. Le résumé doit aussitôt afficher le mode choisi. Pour les relier, le store expose une préférence et une action pour l’inverser.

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
## Où déclarer le type des données ?
L’API doit renvoyer `["Ada", "Lin"]`. Que se passe-t-il si elle renvoie `["Ada", 42]` ? Vérifions la liste dans la fonction qui interroge le serveur. Les composants qui l’utilisent pourront alors se fier au résultat.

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
À l’ouverture de la page, la première réponse se fait encore attendre. Un appel immédiat à `query.data.join(', ')` risque donc d’échouer. Écartons d’abord les situations où nous ne pouvons pas afficher les noms.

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
Vous ouvrez `/pages/3`. Pour calculer la page suivante, vous ajoutez 1 au paramètre reçu. Sans conversion, vous obtiendriez `'31'`. Convertissons le texte, puis vérifions que le résultat représente un numéro de page valide.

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
La fonction précédente vérifie la forme du numéro. Elle accepte 99 même si le document ne compte que dix pages. Pour distinguer un numéro invalide d’une page absente, il reste à chercher la page dans le document.

| Demande | Décision |
|---|---|
| `/pages/abc` | `400` car le numéro est illisible |
| `/pages/99` si la page manque | `404` car la ressource est absente |
| `/pages/3` si elle existe | `200` avec les données |

**Erreur à éviter** — `Number('3.5')` produit un nombre, mais la page 3,5 n’existe pas. Définissez les valeurs autorisées avant de chercher une ressource. Déclarer le type du corps de réponse ne valide pas les entrées de l’utilisateur.
