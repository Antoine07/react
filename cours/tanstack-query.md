## Configurer TanStack Query
**TanStack Query** vous aide à charger, conserver et actualiser les données d’un serveur. Une copie de la dernière réponse reste disponible dans un **cache** que plusieurs composants peuvent consulter.

Dans cet exemple, le serveur conserve le nombre de places libres d’un atelier. Plusieurs personnes peuvent réserver en même temps. Après chaque réservation, l’application redemande le nombre de places au serveur.

### Installer la bibliothèque

```bash
npm install @tanstack/react-query@5
```

### Mettre le cache à disposition des composants

`QueryClient` gère le cache. Créez-le une seule fois en dehors des composants. `QueryClientProvider` donne accès à ce client aux composants qu’il entoure.

Dans **`src/App.jsx`**, commencez par afficher une version simple de l’atelier.

```jsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const client = new QueryClient()

function Workshop() {
  return <h1>Atelier React</h1>
}

export default function App() {
  return (
    <QueryClientProvider client={client}>
      <Workshop />
    </QueryClientProvider>
  )
}
```

### Observer les requêtes

@atelier booking 315 Réserver une place et observer les lectures

La démonstration utilise un serveur simulé. La première lecture indique trois places. Réservez une place. La deuxième lecture indique deux places. Un refus laisse le numéro de lecture et les places inchangés.

[Premiers pas avec TanStack Query](https://tanstack.com/query/latest/docs/framework/react/quick-start)

## useQuery · Lire le nombre de places
`useQuery` lit les données d’une requête et tient le composant informé de son état. Pour tester cet exemple sans API, vous pouvez simuler une réponse asynchrone dans le même fichier.

Ajoutez cet import et ces déclarations en haut de **`src/App.jsx`**.

```jsx
import { useQuery } from '@tanstack/react-query'

let places = 3

async function readPlaces() {
  return places
}
```

Remplacez ensuite la fonction `Workshop`. Conservez `App` et son fournisseur.

```jsx
function Workshop() {
  const list = useQuery({
    queryKey: ['places'],
    queryFn: readPlaces,
    staleTime: 60000
  })

  if (list.isPending) return <p>Chargement…</p>
  if (list.isError) return <p>Lecture impossible</p>
  return <p>Places libres · {list.data}</p>
}
```

- `queryKey` identifie la donnée dans le cache. Deux composants qui lisent les mêmes places utilisent la même clé.
- `queryFn` indique comment obtenir cette donnée. TanStack Query place la réponse dans `list.data`.
- `staleTime` indique pendant combien de temps la réponse est considérée comme à jour. Ici, 60 000 millisecondes correspondent à une minute.

Avec `npm run dev`, vous devez voir « Places libres · 3 ». Une fois la minute écoulée, le retour sur la page peut déclencher une nouvelle lecture. Ce délai ne programme aucune lecture périodique.

## useMutation · Réserver puis actualiser
Une **mutation** demande au serveur de modifier une donnée. Après confirmation, `invalidateQueries` signale que les résultats associés à une clé peuvent avoir changé. Les composants qui utilisent cette requête peuvent alors recevoir une réponse actualisée.

@schema cache

Ajoutez ce code en haut de `src/App.jsx`. La fonction `bookPlace` simule une réservation. Elle refuse la demande lorsque toutes les places sont prises.

```jsx
import { useMutation, useQueryClient } from '@tanstack/react-query'

async function bookPlace() {
  if (places === 0) throw new Error('Atelier complet')
  places -= 1
}
```

Ajoutez le composant suivant au même fichier. Il utilise la même clé `['places']` que `Workshop`.

```jsx
function BookingButton() {
  const cache = useQueryClient()
  const booking = useMutation({
    mutationFn: bookPlace,
    onSuccess: () => cache.invalidateQueries({ queryKey: ['places'] })
  })

  return <>
    <button disabled={booking.isPending} onClick={() => booking.mutate()}>
      Réserver
    </button>
    {booking.isError && <p role="alert">{booking.error.message}</p>}
  </>
}
```

Dans `App`, placez `<BookingButton />` juste après `<Workshop />`, à l’intérieur du fournisseur. Cliquez sur « Réserver ». La lecture suivante affiche deux places. À la quatrième tentative, « Atelier complet » apparaît et le compteur reste à zéro.

Ici, recharger la page réinitialise la variable `places`. Dans [l’atelier complet](exemples/ateliers.zip), `src/Bookings.jsx` permet aussi de suivre le numéro de chaque lecture et de simuler un refus.

## @exercice 36

## Deux erreurs que le numéro de lecture révèle
**Pourquoi le groupe B affiche-t-il Ada ?** Avec la clé `['students']`, le cache ne peut pas distinguer A de B. Utilisez `['students', groupId]`. Au premier affichage de B, sa propre lecture n° 1 affiche Lin.

**Lin reste à zéro après la validation.** Si le serveur a bien enregistré le point, comparez la clé de la lecture à celle de l’invalidation.

**Dans le projet avec connexion**, une panne peut survenir après une écriture réussie. Relisez la progression avant de retenter une validation incertaine. Ne partagez pas le cache privé entre deux sessions. Le projet évalué conserve son propre système de requêtes et de gestion des accès.

[Clés de requête](https://tanstack.com/query/v5/docs/framework/react/guides/query-keys) · [Fraîcheur et relecture](https://tanstack.com/query/v5/docs/framework/react/guides/important-defaults) · [Invalidation après écriture](https://tanstack.com/query/v5/docs/framework/react/guides/invalidations-from-mutations)

## Quel outil choisir pour le tableau de bord ?
Avant de choisir un Hook, demandez-vous qui peut changer la donnée. Vous seul tapez dans votre champ de recherche. Plusieurs vues peuvent modifier vos favoris. Un autre professeur peut mettre à jour un score depuis son poste.

| Besoin | Premier outil à envisager | Exemple |
|---|---|---|
| Une valeur utile à une vue | `useState` | Saisie du filtre |
| Plusieurs actions changent un même état selon des règles | `useReducer` | Étapes et erreurs d’un formulaire |
| Une valeur fournie par un parent à ses descendants | `useContext` | Thème de la classe |
| Plusieurs vues lisent et modifient un état d’interface partagé | Zustand | Identifiants des favoris |
| Une donnée distante qui peut évoluer | TanStack Query | Progressions confirmées par le serveur |

**Défi facultatif.** Dessinez une vue « Mes favoris » dans laquelle la progression de Lin change après une validation. Indiquez où lire les identifiants, où lire les scores et quand recalculer la liste visible.
