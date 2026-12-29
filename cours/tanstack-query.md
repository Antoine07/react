## Combien reste-t-il de places ?
Trois places sont libres. Une réservation acceptée fait passer le nombre à **2**. Une réservation refusée laisse **2** places.

@atelier booking 315 Réserver une place et observer les lectures

| Action | Places | Numéro de lecture |
|---|---:|---:|
| Ouvrir la démo | 3 | 1 |
| Réserver | 2 | 2 |
| Simuler un refus | 2 | 2 |

Dans cette démo, le serveur est simulé. Après une réservation acceptée, la page lui redemande combien de places restent.

## useQuery · Lire le nombre de places
TanStack Query conserve une copie de la dernière réponse dans un **cache**.

```jsx
const list = useQuery({
  queryKey: ['places'],
  queryFn: readPlaces,
  staleTime: 60000,
  refetchOnWindowFocus: false
})
```

- `queryKey` donne un nom à cette donnée.
- `queryFn` indique comment la lire. Le résultat arrive dans `list.data`.
- `staleTime` permet ici de réutiliser la réponse pendant une minute.

Au premier chargement, `list.isPending` permet de montrer un message d’attente. Pendant une actualisation, les anciennes données peuvent rester visibles.

<details><summary>Où se trouve le cache ?</summary>

```jsx
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query'

const client = new QueryClient()

function Bookings() {
  return <QueryClientProvider client={client}><Workshop /></QueryClientProvider>
}
```

On crée le client en dehors du composant pour conserver le cache entre les rendus.

</details>

## useMutation · Réserver puis actualiser
Une **mutation** demande au serveur de modifier une donnée. Après la réservation, le serveur compte 2 places mais la copie locale en indique encore 3.

@schema cache

```jsx
const cache = useQueryClient()
const booking = useMutation({
  mutationFn: bookPlace,
  onSuccess: () => cache.invalidateQueries({ queryKey: ['places'] })
})
```

`bookPlace` envoie la demande. En cas de succès, `invalidateQueries` marque la réponse précédente comme périmée. La vue ouverte relit le nombre de places et affiche **2**.

Si la demande est refusée, `onSuccess` ne s’exécute pas. `booking.isError` permet d’afficher le refus.

## @exercice 36

## Deux erreurs que le numéro de lecture révèle
**Le groupe B affiche Ada.** La fonction lit le bon groupe, mais les deux groupes partagent une clé. Ajoutez le groupe dans la clé. Avec l’exemple corrigé, B ouvre sa propre lecture n° 1 et affiche Lin.

**Lin reste à zéro après la validation.** Si le serveur a bien enregistré le point, comparez la clé de la lecture à celle de l’invalidation.

**Dans le projet avec connexion**, une panne peut survenir après une écriture réussie. Relisez la progression avant de retenter une validation incertaine. Ne partagez pas le cache privé entre deux sessions. Le projet évalué conserve son propre système de requêtes et de gestion des accès.

[Clés de requête](https://tanstack.com/query/v5/docs/framework/react/guides/query-keys) · [Fraîcheur et relecture](https://tanstack.com/query/v5/docs/framework/react/guides/important-defaults) · [Invalidation après écriture](https://tanstack.com/query/v5/docs/framework/react/guides/invalidations-from-mutations)

## Quel outil choisir pour le tableau de bord ?
**Testez-vous.** Placez le filtre de recherche, les favoris et la progression confirmée par le serveur. Quelle donnée doit encore être exacte si une seconde personne modifie une fiche ?

| Besoin | Premier outil à envisager | Exemple |
|---|---|---|
| Une valeur utile à une vue | `useState` | Saisie du filtre |
| Plusieurs actions changent un même état selon des règles | `useReducer` | Étapes et erreurs d’un formulaire |
| Une valeur fournie par un parent à ses descendants | `useContext` | Thème de la classe |
| Plusieurs vues lisent et modifient un état d’interface partagé | Zustand | Identifiants des favoris |
| Une donnée distante qui peut évoluer | TanStack Query | Progressions confirmées par le serveur |

**Défi facultatif.** Dessinez une vue « Mes favoris » dans laquelle la progression de Lin change après une validation. Indiquez où lire les identifiants, où lire les scores et quand recalculer la liste visible.
