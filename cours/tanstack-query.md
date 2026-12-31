## Combien reste-t-il de places ?
La page annonce trois places libres. Vous en réservez une. Pendant ce temps, quelqu’un d’autre peut aussi réserver. Pouvez-vous connaître le nombre exact de places restantes en retranchant simplement un à ce que vous voyez ?

@atelier booking 315 Réserver une place et observer les lectures

| Action | Places | Numéro de lecture |
|---|---:|---:|
| Ouvrir la démo | 3 | 1 |
| Réserver | 2 | 2 |
| Simuler un refus | 2 | 2 |

Dans cette démo, le serveur est simulé et vous êtes seul à réserver. Après confirmation, la page relit le nombre de places. La deuxième lecture renvoie **2**. Un refus laisse le nombre de places et le numéro de lecture inchangés.

## useQuery · Lire le nombre de places
Chaque fois que le composant s’affiche, il a besoin du nombre de places. Doit-il interroger le serveur à chaque rendu ? Avec `useQuery`, il peut retrouver la dernière réponse dans une mémoire partagée, le **cache**.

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
La dernière lecture indique encore trois places. Vous venez pourtant d’en réserver une. Comment prévenir toutes les vues qui affichent ce nombre ?

On appelle **mutation** une demande de modification envoyée au serveur. Lorsqu’elle réussit, on peut signaler à TanStack Query que la réponse précédente est périmée.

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
