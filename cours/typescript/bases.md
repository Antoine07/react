# 01 | Pourquoi TypeScript ? | Comprendre pourquoi une addition peut produire « 1020 » et repérer le problème avant d’ouvrir la page.
## Combien font 10 et 20 ?
Vous vendez dix places le matin et vingt l’après-midi. L’écran affiche **1020 places**. Avant de modifier le calcul, regardez la valeur du deuxième argument. Que changent les guillemets ?

```js
function add(a, b) {
  return a + b
}

add(10, "20") // "1020"
```

Le deuxième argument vient de la propriété `value` d’un champ HTML. Elle fournit du texte, même si vous tapez des chiffres. Avec `"20"` à droite du `+`, JavaScript transforme aussi 10 en texte et assemble `"10"` et `"20"`. L’opération réussit, mais le total est faux.

## Décrire ce que la fonction accepte
Pourriez-vous repérer l’erreur au moment d’écrire `add(10, "20")` ? Précisez que `add` attend deux nombres. TypeScript peut alors vérifier chaque appel avant d’exécuter le programme. C’est la **vérification statique**.

En TypeScript, `: number` après un paramètre indique qu’il faut fournir un nombre. Après la parenthèse, il précise le type du résultat.

```ts
function add(a: number, b: number): number {
  return a + b
}

add(10, "20") // Erreur de type sur le second argument
add(10, 20)   // 30
```

Le vérificateur détecte la mauvaise utilisation **avant l’exécution**. L’annotation ne convertit aucune valeur.

Corrigeons le problème à l’endroit où la saisie entre dans le programme.

```ts
function totalSeats(text: string) {
  const seats = Number(text)
  if (text.trim() === '' || !Number.isSafeInteger(seats) || seats < 0) {
    return 'Nombre de places invalide'
  }
  return add(10, seats)
}
```

`totalSeats('20')` renvoie **30**. Un champ vide donne un message d’erreur. Sans le contrôle du texte, `Number('')` aurait donné 0.

## TypeScript peut aussi déduire un type
Faut-il ajouter `: number` partout ? Regardez ce qui se passe si vous donnez d’abord la valeur 10 à une variable.

```ts
let seats = 10
seats = 20
seats = "vingt" // Erreur
```

TypeScript observe la valeur initiale. Il déduit que `seats` doit rester un nombre. Cette déduction s’appelle **l’inférence**.

@flow Inférence | Valeur initiale~10 | Type déduit~number | Nouvelle valeur~20 accepté

Laissez TypeScript déduire les types évidents. Précisez les paramètres d’une fonction quand leur type ne peut pas être déduit du contexte.

## Que reçoit le navigateur ?
Votre éditeur souligne `add(10, "20")` en rouge. Pourtant, Vite affiche la page. Comment ces deux choses sont-elles possibles ?

@flow Du fichier source à la page | Fichier .ts~const n: number = 2 | Vite retire les types~const n = 2 | Navigateur~Exécute le JavaScript

Le fichier `.ts` contient du TypeScript. On utilise `.tsx` lorsqu’il contient aussi du JSX.

- `tsconfig.json` regroupe les règles du projet. `strict: true` active notamment le contrôle des valeurs absentes.
- `tsc --noEmit` vérifie les types sans écrire de fichiers JavaScript.
- Vite transforme les fichiers TypeScript en JavaScript. Cette transformation s’appelle la **transpilation**. Une page visible peut encore contenir des erreurs de type.

Une panne réseau ou une réponse inattendue survient **à l’exécution**. Il faudra la traiter dans le programme.

[TypeScript et Vite](https://vite.dev/guide/features.html#typescript) · [Les bases de TypeScript](https://www.typescriptlang.org/docs/handbook/2/basic-types.html)

# 02 | Données et fonctions | Préciser ce qu’une fonction reçoit, ce qu’elle renvoie et les cas où une valeur manque.
## Une valeur, une liste ou une paire ?
Pour calculer la recette, une liste de prix suffit. Pour imprimer un billet, vous avez aussi besoin du libellé du tarif. Comment associer « Adulte » et 12 € en conservant leur ordre ?

```ts
const title = 'Balade à vélo'   // string
const price = 12                // number
const available = true          // boolean
const prices: number[] = [12, 8, 15]
const ticket: [string, number] = ['Adulte', 12]
```

Dans un tableau `number[]`, chaque élément est un nombre. Dans le **tuple** `[string, number]`, la position a un sens. Le libellé vient en premier, le prix en second.

## Quand un argument est facultatif
Un billet porte toujours un nom. Si vous ne précisez pas la quantité, vous en voulez un. La salle, elle, est parfois inconnue. Ces deux informations peuvent être omises pour des raisons différentes.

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
Un tarif gratuit et un tarif introuvable doivent-ils afficher le même message ? Cherchons une place à 0 € dans une liste qui n’en contient aucune.

```ts
const prices = [12, 8]
const free = prices.find(price => price === 0)
const selected: number | null = null
```

Ici, `free` vaut `undefined` parce que `find` n’a rien trouvé. L’application utilise `null` pour indiquer que vous n’avez pas encore choisi de place.

```ts
function formatPrice(price: number | undefined): string {
  if (price === undefined) return 'Tarif inconnu'
  return price.toFixed(2) + ' €'
}
```

`formatPrice(free)` affiche « Tarif inconnu » et `formatPrice(0)` affiche « 0.00 € ». Avec `if (!price)`, les deux appels auraient affiché « Tarif inconnu ».

## Que faire d’une donnée inconnue ?
Vous recevez un titre depuis un fichier. Vous aimeriez retirer les espaces inutiles avec `trim()`. Que se passe-t-il si le fichier contient le nombre 42 à la place du titre ?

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
Vous connaissez le prénom et l’identifiant de Lin, mais vous n’avez pas sa photo. La fiche doit rester utilisable. Marquez uniquement la photo comme facultative avec `?`.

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
Un enseignant et un étudiant ont tous les deux une adresse e-mail. Pour éviter de décrire cette propriété deux fois, nommons cette partie commune `Contact`.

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

`Teacher` reprend l’e-mail de `Contact` et ajoute `subject` grâce à `extends`. Pour décrire un objet, `type` et `interface` conviennent tous les deux.

`type` permet aussi de nommer des combinaisons. `CourseName` accepte **l’un ou l’autre** des deux titres. `Enrollment` demande **à la fois** les propriétés de `Member` et celles de `Contact`.

## Deux objets peuvent convenir à la même fonction
Faut-il créer une deuxième fonction pour afficher le nom d’une intervenante qui possède aussi une ville ? Regardez ce que la fonction lit réellement.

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
Vous avez écrit `'teatcher'` au lieu de `'teacher'`. Un paramètre de type `string` l’accepterait sans difficulté. Comment signaler l’erreur dès l’appel ?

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
Pour envoyer une confirmation, vous recevez soit une adresse e-mail, soit un numéro de téléphone. Avant de lire `email`, il faut savoir si cette propriété existe.

```ts
type Recipient = { email: string } | { phone: string }

function destination(contact: Recipient) {
  if ('email' in contact) return contact.email
  return contact.phone
}
```

Le test `in` vérifie la présence d’une propriété. Dans la première branche, le type possible se réduit à la forme avec `email`. C’est le **narrowing**. Le test `typeof value === 'string'` joue le même rôle pour une valeur primitive.

## Une seule situation à la fois
Imaginez deux indicateurs, `isLoading` et `isAuthenticated`. S’ils valent tous les deux `true`, faut-il afficher « Vérification… » ou l’e-mail ? Pour notre écran, nous voulons choisir une seule situation à la fois.

```ts
type Session =
  | { status: 'loading' }
  | { status: 'anonymous' }
  | { status: 'authenticated'; email: string }
```

@branches Trois états possibles pour la session | loading~Vérification… | anonymous~Se connecter | authenticated~Afficher l’e-mail

Chaque variante possède une propriété `status` qui l’identifie. Cette **union discriminée** réserve `email` à la session connectée.

## Lire seulement les données disponibles
Une personne anonyme n’a pas d’e-mail à afficher. Comment écrire le message de bienvenue pour que TypeScript sache à quel moment l’adresse est disponible ?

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
