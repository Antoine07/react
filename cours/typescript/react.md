# 05 | Du JSX au TSX | Typer les props d’un composant et transmettre un clic à son parent.
## Qu’est-ce qui change dans un composant ?
Dans un projet Vite, `npm create vite@latest my-app -- --template react-ts` crée une application React TypeScript. Le modèle fournit la configuration JSX et les types de React. Le composant reste une fonction.

```tsx
type BadgeProps = {
  label: string
  count?: number
}

function Badge({ label, count = 0 }: BadgeProps) {
  return <p>{label} · {count}</p>
}

<Badge label="Places" count={3} />
```

`BadgeProps` décrit l’objet reçu par `Badge`. Le fichier porte l’extension `.tsx`.

**Erreur à éviter** — `count="3"` transmet une chaîne. Les accolades de `count={3}` transmettent le nombre.

## Une fonction parmi les props
@flow Un clic dans une fiche | Parent~Choisit le titre et la fonction | Props~title et onOpen | Enfant~Appelle onOpen au clic

```tsx
type BookProps = {
  title: string
  onOpen: () => void
}

function Book({ title, onOpen }: BookProps) {
  return <button onClick={onOpen}>{title}</button>
}

function Library() {
  return <Book title="Dune" onOpen={() => console.log('Dune')} />
}
```

`() => void` décrit une fonction sans argument. Pour remonter l’identifiant d’un livre, on pourrait demander `onOpen: (id: number) => void`.

## Accueillir du contenu avec children
```tsx
import type { ReactNode } from 'react'

type PanelProps = { children: ReactNode }

function Panel({ children }: PanelProps) {
  return <section>{children}</section>
}

<Panel><strong>Trois livres disponibles</strong></Panel>
```

`children` contient ce que le parent a placé entre les balises. `ReactNode` accepte entre autres du texte, un élément React ou une liste d’éléments. `import type` importe un nom utilisé uniquement pour le typage.

[Utiliser TypeScript avec React](https://react.dev/learn/typescript)

# 06 | Typer les Hooks | Distinguer les types que React peut déduire de ceux que vous devez préciser.
## Quel type pour la première valeur ?
Dans les extraits suivants, les Hooks sont importés depuis `react` et appelés au premier niveau d’un composant. Le type `Book` décrit un objet avec une propriété `title: string`.

```tsx
const [count, setCount] = useState(0)
const [book, setBook] = useState<Book | null>(null)
const [titles, setTitles] = useState<string[]>([])
```

Avec `0`, TypeScript déduit un nombre. Avec `null`, il ignore qu’un livre arrivera ensuite. Les chevrons précisent les valeurs que le state pourra recevoir.

```tsx
return <p>{book ? book.title : 'Aucun livre choisi'}</p>
```

Un tableau initialement vide peut aussi nécessiter une indication sur ses futurs éléments.

## Quand la référence est-elle disponible ?
```tsx
import { useRef } from 'react'

function Search() {
  const input = useRef<HTMLInputElement>(null)
  return <>
    <input ref={input} aria-label="Recherche" />
    <button onClick={() => input.current?.focus()}>
      Chercher
    </button>
  </>
}
```

Avant le montage du champ, `current` vaut `null`. Le `?.` appelle `focus` seulement si le champ existe. Le type `HTMLInputElement` donne accès aux propriétés d’un champ HTML.

## Un calcul ou un effet ?
```tsx
const visible = useMemo(
  () => books.filter(book => book.title.includes(query)),
  [books, query]
)

useEffect(() => {
  const id = window.setInterval(() => setPage(p => p + 1), 5000)
  return () => window.clearInterval(id)
}, [])
```

Pour une liste `Book[]`, `visible` est aussi un `Book[]`. Le filtre peut être écrit directement si le calcul est peu coûteux.

L’effet installe un minuteur. La fonction renvoyée le supprime. **Erreur fréquente** — Une fonction `async` renvoie une promesse. Placez le traitement asynchrone dans l’effet au lieu de déclarer l’effet lui-même `async`.

## Partager une préférence
```tsx
import { createContext, useContext } from 'react'

type Theme = 'light' | 'dark'
const ThemeContext = createContext<Theme>('light')

function Toolbar() {
  const theme = useContext(ThemeContext)
  return <nav data-theme={theme}>Bibliothèque</nav>
}
```

En l’absence de fournisseur, `Toolbar` utilise `light`. Si le contexte représente une session absente au départ, déclarez `Session | null` et vérifiez sa présence.

Quand plusieurs actions modifient le même état, `useReducer` permet de nommer ces actions. [Voir le panier et ses actions](13.html).

# 07 | Formulaires et événements | Lire un champ et expliquer une erreur de saisie avant d’envoyer le formulaire.
## Quel élément a changé ?
```tsx
import { useState, type ChangeEvent } from 'react'

function CityField() {
  const [city, setCity] = useState('')

  function updateCity(event: ChangeEvent<HTMLInputElement>) {
    setCity(event.currentTarget.value)
  }

  return <input value={city} onChange={updateCity} />
}
```

`currentTarget` désigne le champ qui porte le gestionnaire. Pour `onChange={event => setCity(event.currentTarget.value)}`, TypeScript déduit le type de `event` directement dans le JSX.

## Soumettre un formulaire
```tsx
import type { FormEvent } from 'react'

function save(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()
  const data = new FormData(event.currentTarget)
  const city = data.get('city')
  if (typeof city === 'string') console.log(city.trim())
}

<form onSubmit={save}>
  <input name="city" />
  <button>Enregistrer</button>
</form>
```

La clé de lecture vient de `name`. `get` peut fournir une chaîne, un fichier ou `null`. Le test écarte les cas où `trim` échouerait.

## Une chaîne peut être vide
TypeScript autorise `''` comme valeur de type `string`. Pour vérifier le contenu réellement saisi, décrivez la règle avec Zod.

```ts
import { z } from 'zod'

const CitySchema = z.object({
  city: z.string().trim().min(2, 'Indiquez une ville')
})

const result = CitySchema.safeParse({ city: ' ' })
if (!result.success) {
  console.log(result.error.issues[0]?.message)
} else {
  console.log(result.data.city)
}
```

`safeParse` renvoie soit des données validées, soit des erreurs. Pour une adresse, Zod 4 propose `z.email()`. Pour un nombre minimum de caractères, utilisez `z.string().min(8)`.

[Comprendre la validation avec Zod](https://zod.dev/basics)

# 08 | Comprendre les génériques | Écrire une seule fonction qui conserve le type des éléments reçus.
## Pourquoi les chevrons ?
```ts
function first<T>(items: T[]): T | undefined {
  return items[0]
}

const city = first(['Lyon', 'Paris'])
const score = first([12, 16])
```

`T` représente le type d’un élément. Le type est déterminé pour chaque appel. La liste peut être vide, donc `undefined` fait partie du résultat.

@branches Une fonction, plusieurs appels | first(['Lyon'])~string ou undefined | first([12])~number ou undefined | first<number>([])~undefined à l’exécution

## Limiter les valeurs acceptées
```ts
function initials<T extends { name: string }>(item: T) {
  return item.name.slice(0, 2).toUpperCase()
}

initials({ name: 'Ada', city: 'Lyon' }) // AD
```

`extends` impose une forme minimale. Ici, tout objet possédant un nom convient. Si la fonction n’utilise que ce nom et renvoie toujours une chaîne, un simple paramètre `{ name: string }` suffit aussi.

## Lire une clé existante
```ts
const book = { title: 'Dune', pages: 800 }
type Book = typeof book
type Key = keyof Book // 'title' ou 'pages'

function read<T, K extends keyof T>(item: T, key: K): T[K] {
  return item[key]
}

const pages = read(book, 'pages') // number
```

Dans un type, `typeof` récupère le type de la variable. `keyof` en extrait les clés. `T[K]` correspond au type de la valeur lue. `read(book, 'price')` est refusé.

[Les génériques en TypeScript](https://www.typescriptlang.org/docs/handbook/2/generics.html)

# 09 | Lire et vérifier une API | Distinguer une panne HTTP d’une réponse JSON inutilisable.
## Que promet une fonction async ?
```ts
type Book = { title: string }

async function getBooks(): Promise<Book[]> {
  const response = await fetch('/api/books')
  if (!response.ok) throw new Error('Lecture impossible')
  return response.json()
}
```

`Promise<Book[]>` annonce qu’en cas de succès, `await getBooks()` fournira une liste de livres. Mais que se passe-t-il si le serveur renvoie `[{ "title": 42 }]` ?

**Le défaut de cet exemple** — L’annotation ne contrôle aucune propriété de la réponse. Le code pourrait appeler `toUpperCase()` sur un nombre.

## Vérifier les données à l’arrivée
@flow De l’API à React | Réponse JSON~unknown | Schéma Zod~Vérifie chaque livre | Composant~Book[] ou erreur

```ts
import { z } from 'zod'

const BookSchema = z.object({ title: z.string().min(1) })
type Book = z.infer<typeof BookSchema>

async function getBooks(): Promise<Book[]> {
  const response = await fetch('/api/books')
  if (!response.ok) throw new Error('Erreur HTTP ' + response.status)
  const raw: unknown = await response.json()
  return z.array(BookSchema).parse(raw)
}
```

`z.infer` déduit le type depuis le schéma. `parse` interrompt la lecture en lançant une erreur si la forme reçue est incorrecte. `safeParse` permet de traiter le résultat dans une condition.

## Quel message afficher ?
| Situation | Détection | Message possible |
|---|---|---|
| Réseau indisponible | `fetch` échoue | Serveur inaccessible |
| Réponse HTTP 503 | `response.ok` vaut `false` | Service indisponible |
| JSON incorrect | `response.json()` échoue | Réponse illisible |
| Propriété manquante | Le schéma refuse la valeur | Données invalides |
| Liste vide valide | `books.length === 0` | Aucun livre |

**Erreur à éviter** — `raw as Book[]` demande au vérificateur de vous faire confiance. Le JSON reste inchangé. Pour des données extérieures, gardez la vérification à l’exécution.

# 10 | Migrer le tableau de bord JWT | Passer un client React de JavaScript à TypeScript en conservant la connexion et le renouvellement.
## D’où part-on ?
Une application en JavaScript affiche un accueil, un formulaire et un tableau de bord privé. Elle fonctionne déjà. Commencez par observer l’accès direct à `/dashboard` avant et après connexion.

| Fichier | Responsabilité | Migration |
|---|---|---|
| `client.js` | Lecture et renouvellement | `client.ts` |
| `main.jsx` | Composants et routes | `main.tsx` |
| `server.js` | Cookies et droits d’accès | Reste en JavaScript |

`allowJs` permet de migrer un fichier à la fois. Après chaque renommage, adaptez les imports et le script de la page HTML. Vérifiez le comportement et les types séparément.

[Revoir le mécanisme de renouvellement](../jwt-refresh.html)

## Quelles données traversent la frontière ?
```ts
import { z } from 'zod'

type Credentials = { email: string; password: string }
const IdentitySchema = z.object({ email: z.email() })
type Identity = z.infer<typeof IdentitySchema>

async function readIdentity(response: Response): Promise<Identity> {
  const raw: unknown = await response.json()
  return IdentitySchema.parse(raw)
}
```

Les identifiants sont envoyés par le formulaire. L’API renvoie l’identité vérifiée via `GET /api/me`. Le navigateur gère les deux cookies `HttpOnly`. Le composant manipule l’e-mail.

## Quel type donner au client HTTP ?
```ts
type PrivatePath = '/api/me' | '/api/private'

async function requestWithRefresh(path: PrivatePath): Promise<Response> {
  const response = await fetch(path)
  if (response.status !== 401) return response

  const renewal = await fetch('/api/refresh', { method: 'POST' })
  if (renewal.status === 401) return response
  if (!renewal.ok) throw new Error('Renouvellement impossible')
  return fetch(path)
}
```

La fonction ne reçoit que les deux chemins de lecture privée. Elle rejoue une lecture au maximum. Le résultat reste une `Response`, car l’appelant doit encore vérifier le statut et les données de sa propre route.

## Passer l’identité à la page
```tsx
async function requireSession() {
  const response = await requestWithRefresh('/api/me')
  if (response.status === 401) {
    throw redirect({ to: '/login', replace: true })
  }
  if (!response.ok) throw new Error('Vérification impossible')
  return readIdentity(response)
}
```

Déclarez cette fonction comme `beforeLoad` sur la route protégée. `dashboardRoute.useRouteContext()` permet alors de lire l’e-mail typé. Une panne ou une identité invalide doit afficher une erreur distincte du formulaire de connexion.

## Vérifier les destinations des liens
Une fois le routeur créé, enregistrez son type pour que TanStack Router connaisse les routes de l’application.

```tsx
const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
```

Les composants `Link` et les appels à `navigate` peuvent ainsi signaler une faute comme `/dashbord`. Pour une route dynamique `/students/$id`, l’identifiant se lit avec `studentRoute.useParams()`. Le paramètre vient de l’URL, vérifiez-le avant de le convertir en nombre.

[Typage du routeur TanStack](https://tanstack.com/router/latest/docs/framework/react/guide/type-safety)

## Quels états faut-il représenter ?
```ts
type AuthState =
  | { status: 'loading' }
  | { status: 'anonymous' }
  | { status: 'authenticated'; user: Identity }
  | { status: 'error'; message: string }
```

Si un composant gère lui-même la session, cette union empêche de lire un utilisateur absent. Si le routeur gère déjà l’attente, la redirection et les erreurs, évitez de recopier la session dans un deuxième state.

**À vérifier** — Accès direct sans cookie, rechargement après connexion, expiration après 30 secondes, déconnexion et panne de l’API. Un type correct ne garantit pas à lui seul ces comportements.
