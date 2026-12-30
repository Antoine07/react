# 01 | Pourquoi TypeScript ? | Comprendre pourquoi une addition peut produire « 1020 » et repérer le problème avant d’ouvrir la page.
## Combien font 10 et 20 ?
Vous vendez dix places le matin et vingt l’après-midi. Le deuxième nombre vient d’un champ HTML. Sa propriété `value` contient du texte.

```js
function add(a, b) {
  return a + b
}

add(10, "20") // "1020"
```

JavaScript assemble les caractères dès qu’un des deux opérandes de `+` est une chaîne. Le programme continue et affiche un total faux.

## Décrire ce que la fonction accepte
En JavaScript, les valeurs ont un type que le programme utilise pendant l’exécution. TypeScript ajoute une **vérification statique**. Il analyse le code avant de l’exécuter et signale les usages incompatibles.

En TypeScript, `: number` après un paramètre indique qu’il faut fournir un nombre. Après la parenthèse, il précise le type du résultat.

```ts
function add(a: number, b: number): number {
  return a + b
}

add(10, "20") // Erreur de type sur le second argument
add(10, 20)   // 30
```

Le vérificateur détecte la mauvaise utilisation **avant l’exécution**. L’annotation ne convertit aucune valeur.

**À la lecture du champ**, vérifiez que le texte n’est pas vide, convertissez-le avec `Number` et assurez-vous que le résultat est un nombre fini.

## TypeScript peut aussi déduire un type
```ts
let seats = 10
seats = 20
seats = "vingt" // Erreur
```

TypeScript observe la valeur initiale. Il déduit que `seats` doit rester un nombre. Cette déduction s’appelle **l’inférence**.

@flow Inférence | Valeur initiale~10 | Type déduit~number | Nouvelle valeur~20 accepté

Laissez TypeScript déduire les types évidents. Précisez les paramètres d’une fonction quand leur type ne peut pas être déduit du contexte.

## Que reçoit le navigateur ?
@flow Du fichier source à la page | Fichier .ts~const n: number = 2 | Vite retire les types~const n = 2 | Navigateur~Exécute le JavaScript

Le fichier `.ts` contient du TypeScript. On utilise `.tsx` lorsqu’il contient aussi du JSX.

- `tsconfig.json` regroupe les règles du projet. `strict: true` active notamment le contrôle des valeurs absentes.
- `tsc --noEmit` vérifie les types sans écrire de fichiers JavaScript.
- Vite transforme les fichiers TypeScript en JavaScript. Cette transformation s’appelle la **transpilation**. Une page visible peut encore contenir des erreurs de type.

Une panne réseau ou une réponse inattendue survient **à l’exécution**. Il faudra la traiter dans le programme.

[TypeScript et Vite](https://vite.dev/guide/features.html#typescript) · [Les bases de TypeScript](https://www.typescriptlang.org/docs/handbook/2/basic-types.html)

# 02 | Données et fonctions | Préciser ce qu’une fonction reçoit, ce qu’elle renvoie et les cas où une valeur manque.
## Une valeur, une liste ou une paire ?
```ts
const title = 'Balade à vélo'   // string
const price = 12                // number
const available = true          // boolean
const prices: number[] = [12, 8, 15]
const ticket: [string, number] = ['Adulte', 12]
```

Dans un tableau `number[]`, chaque élément est un nombre. Dans le **tuple** `[string, number]`, la position a un sens. Le libellé vient en premier, le prix en second.

## Quand un argument est facultatif
```ts
function label(name: string, count = 1, room?: string): string {
  const text = name + ' × ' + count
  return room ? text + ' · ' + room : text
}

label('Adulte')            // Adulte × 1
label('Enfant', 2, 'A')    // Enfant × 2 · A
```

La valeur par défaut `1` permet de déduire `number`. Le `?` autorise l’absence de `room`. La fonction reçoit alors `undefined` pour ce paramètre.

Une fonction qui affiche ce libellé sans fournir de résultat utile à son appelant peut avoir le type de retour `void`.

## Et s’il manque une valeur ?
```ts
const prices = [12, 8]
const free = prices.find(price => price === 0)
const selected: number | null = null
```

`find` renvoie `undefined` quand aucun élément ne convient. Ici, `null` exprime un choix explicite de l’application, aucune place sélectionnée.

```ts
function formatPrice(price: number | undefined): string {
  if (price === undefined) return 'Tarif inconnu'
  return price.toFixed(2) + ' €'
}
```

**Erreur à éviter** — `if (!price)` traiterait aussi le tarif gratuit `0` comme une valeur manquante.

## Que faire d’une donnée inconnue ?
```ts
function normalize(value: unknown): string {
  if (typeof value !== 'string') return 'Sans titre'
  return value.trim()
}
```

Avec `any`, le vérificateur laisserait passer `value.trim()` même pour un nombre. `unknown` oblige à examiner la valeur avant de l’utiliser. Après le test, TypeScript sait que `value` est une chaîne.

**Essai** — `normalize(42)` renvoie « Sans titre ». `normalize('  Ada  ')` renvoie « Ada ».

# 03 | Décrire un objet | Donner une forme commune aux données d’une promotion et gérer les propriétés facultatives.
## Que contient une fiche ?
Un type décrit les propriétés attendues. La fiche de Lin reste valide même si elle ne contient aucune photo.

```ts
type Member = {
  readonly id: number
  name: string
  avatar?: string
}

const lin: Member = { id: 8, name: 'Lin' }
const members: Member[] = [lin]
const picture = lin.avatar ?? 'default.png'
```

`readonly` empêche de réaffecter `lin.id` dans ce code TypeScript. Il ne fige pas l’objet à l’exécution. `??` fournit une valeur de remplacement si la photo manque.

## Choisir type ou interface
```ts
interface Contact {
  email: string
}

interface Teacher extends Contact {
  subject: string
}

type CourseName = 'React' | 'TypeScript'
type Enrollment = Member & Contact
```

`interface` décrit ici un objet et `extends` ajoute des propriétés. `type` donne un nom à une forme d’objet ou à une combinaison de types. L’intersection `Member & Contact` exige les propriétés des deux objets.

## Deux objets peuvent convenir à la même fonction
```ts
function displayName(person: { name: string }) {
  return person.name.toUpperCase()
}

const speaker = { id: 4, name: 'Ada', city: 'Lyon' }
displayName(speaker) // ADA
```

La fonction a seulement besoin de `name`. La variable `speaker` possède cette propriété avec le bon type. On appelle cela le **typage structurel**.

**Erreur à éviter** — Un objet écrit directement dans l’appel peut déclencher une vérification supplémentaire des propriétés inconnues. Vérifiez d’abord l’orthographe des clés.

# 04 | Unions et narrowing | Autoriser plusieurs formes de données et reconnaître celle que l’on peut utiliser.
## Limiter les valeurs autorisées
```ts
type Role = 'admin' | 'teacher' | 'student'

function canEdit(role: Role) {
  return role === 'admin' || role === 'teacher'
}

canEdit('teacher') // true
canEdit('visitor') // Erreur de type
```

`|` se lit « ou ». Chaque chaîne écrite entre guillemets représente une valeur précise, appelée **type littéral**. Le contrôle porte sur les appels connus de TypeScript.

## Comment préciser le type dans une branche ?
```ts
type Contact = { email: string } | { phone: string }

function destination(contact: Contact) {
  if ('email' in contact) return contact.email
  return contact.phone
}
```

Le test `in` vérifie la présence d’une propriété. Dans la première branche, le type possible se réduit à la forme avec `email`. C’est le **narrowing**. Le test `typeof value === 'string'` joue le même rôle pour une valeur primitive.

## Une seule situation à la fois
Avec deux indicateurs `isLoading` et `hasError`, les deux peuvent être vrais simultanément. Quel écran choisir ?

```ts
type Session =
  | { status: 'loading' }
  | { status: 'anonymous' }
  | { status: 'authenticated'; email: string }
```

@branches Trois états possibles pour la session | loading~Vérification… | anonymous~Se connecter | authenticated~Afficher l’e-mail

Chaque variante possède une propriété `status` qui l’identifie. Cette **union discriminée** réserve `email` à la session connectée.

## Lire seulement les données disponibles
```ts
function greeting(session: Session) {
  if (session.status === 'loading') return 'Vérification…'
  if (session.status === 'anonymous') return 'Se connecter'
  return 'Bienvenue ' + session.email
}
```

Les deux premiers retours écartent les cas sans identité. Sur la dernière ligne, TypeScript sait que l’e-mail existe.

**Erreur à éviter** — Lire `session.email` avant les tests laisserait de côté les visiteurs anonymes. Une assertion forcée cacherait le problème.

[Réduire un type avec des conditions](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
