# 05 | Du JSX au TSX | Typer les props d’un composant et transmettre un clic à son parent.
## Décrire les props d’un composant
Dans un fichier `.tsx`, le composant reste une fonction JavaScript. Pour typer ses props, décrivez l’objet qu’il reçoit en paramètre.

Dans le [projet Vite TypeScript](01.html#4), remplacez le contenu de **`src/App.tsx`** par cet exemple.

```tsx
type BadgeProps = {
  label: string
  count?: number
}

function Badge({ label, count = 0 }: BadgeProps) {
  return <p>{label} · {count}</p>
}

export default function App() {
  return <Badge label="Places" count={3} />
}
```

`BadgeProps` exige un libellé et autorise l’absence de `count`. Avec `<Badge label="Places" />`, la valeur par défaut s’applique et vous lisez « Places · 0 ».

TypeScript signale `count="3"` car les guillemets transmettent une chaîne. Les accolades de `count={3}` transmettent le nombre.

Essayez les deux écritures et lancez la vérification dans le dossier du projet.

```bash
npx tsc --noEmit -p tsconfig.app.json
```

L’affichage est identique dans les deux cas. La vérification vous indique quelle version permet de faire un calcul avec `count`.

## Une fonction parmi les props
Une prop peut aussi recevoir une fonction. Le type de cette prop décrit les arguments que le composant lui transmettra. Ici, `Book` appelle `onOpen` sans argument.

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
Le contenu de `children` peut être du texte, une balise ou un ensemble d’éléments. Le type `ReactNode` décrit les valeurs que React sait afficher.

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
## Préciser les valeurs possibles avec useState
TypeScript déduit souvent le type d’un état à partir de sa valeur initiale. Si l’état commence par `null` ou un tableau vide, vous pouvez indiquer quelles valeurs il acceptera ensuite.

Voici un extrait à placer au début d’un composant. Importez `useState` depuis `react` et déclarez `type Book = { title: string }` au niveau du module.

```tsx
const [count, setCount] = useState(0)
const [book, setBook] = useState<Book | null>(null)
const [titles, setTitles] = useState<string[]>([])
```

Avec `0`, TypeScript déduit `number`. Avec `useState(null)` seul, il refuserait ensuite `setBook({ title: 'Dune' })` en mode strict. `<Book | null>` autorise les deux situations. Il reste à les distinguer à l’affichage.

```tsx
return <p>{book ? book.title : 'Aucun livre choisi'}</p>
```

Un tableau initialement vide peut aussi nécessiter une indication sur ses futurs éléments.

## Quand la référence est-elle disponible ?
Vous voulez remettre le curseur dans le champ en cliquant sur « Chercher ». Au premier rendu, React n’a pas encore placé le champ dans la page. Comment représenter cette absence temporaire ?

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

## Distinguer le résultat d’un calcul et le nettoyage d’un effet
TypeScript déduit le type du résultat de `useMemo` à partir de la valeur renvoyée par la fonction de calcul. La fonction de `useEffect` peut, quant à elle, renvoyer une fonction de nettoyage. Voici deux extraits d’un catalogue dont les pages défilent automatiquement.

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

L’effet installe un minuteur et renvoie la fonction qui l’arrête. Si vous déclarez la fonction de l’effet `async`, elle renvoie une promesse. React attend une fonction de nettoyage ou aucun résultat. Déclarez la fonction asynchrone à l’intérieur de l’effet et appelez-la depuis celui-ci.

## Partager une préférence
La barre de navigation peut être claire ou sombre. Avec `createContext('light')`, une faute comme `'drak'` passerait inaperçue. Limitons la préférence aux deux thèmes prévus.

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
## Typer un événement de saisie
Pour un gestionnaire déclaré séparément, `ChangeEvent<HTMLInputElement>` précise que la modification provient d’un élément `input`. TypeScript peut alors vérifier les propriétés du champ.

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
Au clic sur « Enregistrer », vous voulez lire la ville. Cette fois, le gestionnaire est placé sur le formulaire entier. `FormData` permet de retrouver la valeur d’un champ à partir de son nom.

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
Une chaîne de caractères peut être vide ou contenir uniquement des espaces. Pour exiger au moins deux caractères après nettoyage, vérifiez la saisie avec un schéma Zod.

```bash
npm install zod@4
```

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

Avec `' '`, `trim()` donne une chaîne vide. `safeParse` renvoie `success: false` et le message « Indiquez une ville ». Avec `'  Lyon  '`, `success` vaut `true` et `result.data.city` contient `'Lyon'`. C’est cette valeur nettoyée que vous pouvez envoyer.

[Comprendre la validation avec Zod](https://zod.dev/basics)

# 08 | Comprendre les génériques | Écrire une seule fonction qui conserve le type des éléments reçus.
## Relier le type des arguments à celui du résultat
Une fonction **générique** accepte plusieurs types tout en préservant la relation entre ses arguments et son résultat. Par exemple, `first` renvoie une ville pour une liste de villes et un nombre pour une liste de scores, si la liste contient au moins un élément.

```ts
function first<T>(items: T[]): T | undefined {
  return items[0]
}

const city = first(['Lyon', 'Paris'])
const score = first([12, 16])
```

Lisez `first<T>` comme « pour un type d’élément `T` ». Au premier appel, TypeScript remplace `T` par `string`. Au second, il le remplace par `number`. Dans les deux cas, la liste pourrait être vide, d’où `undefined`.

@branches Une fonction, plusieurs appels | first(['Lyon'])~string ou undefined | first([12])~number ou undefined | first<number>([])~undefined à l’exécution

## Limiter les valeurs acceptées
Si vous essayez de lire `item.name` sur un type `T` quelconque, TypeScript vous arrête. Après tout, `T` pourrait être un nombre. Précisons ce que tous les objets reçus ont en commun.

```ts
function initials<T extends { name: string }>(item: T) {
  return item.name.slice(0, 2).toUpperCase()
}

initials({ name: 'Ada', city: 'Lyon' }) // AD
```

`extends` impose une forme minimale. Ici, tout objet possédant un nom convient. Si la fonction n’utilise que ce nom et renvoie toujours une chaîne, un simple paramètre `{ name: string }` suffit aussi.

## Lire une clé existante
Avec le même livre, `read(book, 'title')` doit fournir du texte et `read(book, 'pages')` un nombre. Ici, le type du résultat dépend de la clé demandée.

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
## Décrire le résultat d’une fonction asynchrone
Le type de retour d’une fonction `async` décrit la valeur produite lorsque la promesse réussit. La première version de `getBooks` ci-dessous illustre une limite de cette annotation.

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
Considérez les données extérieures comme inconnues jusqu’à leur validation. Par exemple, `[{ "title": 42 }]` est un JSON valide, mais le titre ne permet pas d’appeler `toUpperCase()`. Pour vérifier sa forme, installez Zod si nécessaire.

```bash
npm install zod@4
```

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

## Distinguer une liste vide d’un échec de lecture
Une réponse `[]` indique que la bibliothèque est vide. Une réponse HTTP 503 indique que le service est indisponible. Gardez cette distinction dans les messages présentés à l’utilisateur.

| Situation | Détection | Message possible |
|---|---|---|
| Réseau indisponible | `fetch` échoue | Serveur inaccessible |
| Réponse HTTP 503 | `response.ok` vaut `false` | Service indisponible |
| JSON incorrect | `response.json()` échoue | Réponse illisible |
| Propriété manquante | Le schéma refuse la valeur | Données invalides |
| Liste vide valide | `books.length === 0` | Aucun livre |

**Erreur à éviter** — `raw as Book[]` demande au vérificateur de vous faire confiance. Le JSON reste inchangé. Pour des données extérieures, gardez la vérification à l’exécution.

# 10 | Migrer le tableau de bord JWT | Passer un client React de JavaScript à TypeScript en conservant la connexion et le renouvellement.
## Préparer la migration du client
Vous pouvez introduire TypeScript dans une application existante fichier par fichier. Dans le [projet JWT avec renouvellement](../exemples/jwt-refresh-minimal.zip), commencez par le client HTTP, puis vérifiez les composants et les routes. Le serveur Express conserve son code JavaScript.

Dans le dossier décompressé, installez les dépendances du projet et les types de React.

```bash
npm ci
npm install -D typescript@5.9 @types/react@19 @types/react-dom@19
```

Créez un fichier `tsconfig.json` à la racine du projet. Cette configuration limite la vérification au client et accepte encore les fichiers JavaScript pendant la migration.

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "jsx": "react-jsx",
    "strict": true,
    "allowJs": true,
    "noEmit": true,
    "skipLibCheck": true
  },
  "include": ["src"]
}
```

| Fichier | Responsabilité | Migration |
|---|---|---|
| `client.js` | Lecture et renouvellement | `client.ts` |
| `main.jsx` | Composants et routes | `main.tsx` |
| `server.js` | Cookies et droits d’accès | Reste en JavaScript |

Après chaque renommage, adaptez les imports et le script référencé dans `index.html`. Lancez `npx tsc --noEmit` pour vérifier le code déjà migré, puis `npm run dev` pour tester l’accès à `/dashboard` avant et après connexion.

[Revoir le mécanisme de renouvellement](../jwt-refresh.html)

## Distinguer les identifiants de l’identité vérifiée
Le formulaire demande un e-mail et un mot de passe. Installez Zod avec `npm install zod@4` pour valider la réponse du serveur. Pour accueillir la personne connectée, le tableau de bord a seulement besoin de l’e-mail. Décrivons ces deux objets séparément.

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

## Typer les lectures privées
Le client accepte deux chemins privés. Si une lecture reçoit `401`, il tente un renouvellement, puis relance la lecture une seule fois après confirmation. Le type `PrivatePath` limite les adresses que vous pouvez transmettre à cette fonction.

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
Après la tentative de renouvellement, une réponse `401` invite à se reconnecter. Si le serveur est en panne, le formulaire ne résoudra rien. Voici comment distinguer les deux situations avant d’ouvrir la page.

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
Une lettre oubliée dans `/dashbord` suffit pour casser un lien. Enregistrons le type du routeur pour que TypeScript puisse comparer les destinations aux routes déclarées.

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
Si vous affichez vous-même l’état de la connexion, quelles informations sont disponibles à chaque étape ? Seule une session reconnue donne accès à `user`. Seule une erreur fournit un message.

```ts
type AuthState =
  | { status: 'loading' }
  | { status: 'anonymous' }
  | { status: 'authenticated'; user: Identity }
  | { status: 'error'; message: string }
```

Le test `state.status === 'authenticated'` permet de lire `state.user.email`. Si le routeur gère déjà l’attente, la redirection et les erreurs, utilisez son contexte pour éviter de tenir une deuxième copie de la session à jour.

**À vérifier** — Accès direct sans cookie, rechargement après connexion, expiration après 30 secondes, déconnexion et panne de l’API. Un type correct ne garantit pas à lui seul ces comportements.
