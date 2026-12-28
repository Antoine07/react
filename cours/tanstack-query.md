## Quand faut-il redemander les données ?
Un atelier dispose de trois places. Le navigateur lit la disponibilité. Puis une personne réserve une place. Comment retrouver le nombre confirmé par le serveur ?

Ce chapitre peut se faire indépendamment de Zustand. Il suffit de savoir lire une fonction `async` et distinguer une lecture d’une écriture. Si besoin, reprenez [le chargement d’une fiche](api.html) et [l’exercice 29 sur le cache](optimisation.html#4).

**Faites une prédiction.** Après une réservation acceptée, combien reste-t-il de places ? Et si la demande est refusée ? Essayez les deux cas dans cet ordre. Attendez la fin de chaque opération.

@atelier booking 315 Réserver une place et observer les lectures

| Action | Places | Lecture |
|---|---:|---:|
| Ouvrir la démo | 3 | 1 |
| Réserver | 2 | 2 |
| Simuler un refus | 2 | 2 |

Dans cette démo, les fonctions asynchrones jouent le rôle d’un serveur en mémoire. Un refus intervient avant l’écriture. Rechargez la page pour repartir de trois places.

## Lire une donnée avec useQuery
Le **cache** est une copie locale du dernier résultat obtenu. Pour retrouver cette copie, TanStack Query a besoin d’une clé, `queryKey`. Pour obtenir une nouvelle réponse, il a besoin d’une fonction, `queryFn`. Repérez ces deux éléments avant d’étudier les messages de chargement.

Ouvrez `ateliers/Bookings.jsx` dans la sandbox ou `src/Bookings.jsx` dans [l’archive des ateliers](exemples/ateliers.zip). TanStack Query 5 est déjà installé.

```jsx
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query'

const client = new QueryClient()

function Bookings() {
  return <QueryClientProvider client={client}><Workshop /></QueryClientProvider>
}
```

Le client garde les réponses en mémoire dans un **cache**. Le fournisseur le rend accessible à `Workshop`. Créer le client à chaque rendu ferait perdre le bénéfice de ce cache.

```jsx
const list = useQuery({
  queryKey: ['places'],
  queryFn: readPlaces,
  staleTime: 60000,
  refetchOnWindowFocus: false
})
```

- `queryKey` identifie la donnée. Deux composants qui lisent les places du même atelier peuvent utiliser la même clé.
- `queryFn` est la fonction à appeler pour obtenir la réponse. On passe `readPlaces` sans parenthèses. Le résultat arrive dans `list.data`.
- `staleTime` vaut ici 60 000 ms. Pendant une minute, une nouvelle vue peut réutiliser cette réponse fraîche. Le délai écoulé ne lance pas à lui seul une lecture.

Au premier chargement, `list.isPending` permet d’attendre avant de lire `list.data.places`. Pendant une relecture, `list.isFetching` peut être vrai avec l’ancien nombre encore visible. Si la lecture échoue, `list.isError` permet de proposer `list.refetch()`.

## Écrire avec useMutation puis vérifier la réponse
Repérez ces lignes dans `Workshop`. La fonction `bookPlace` simule une réservation et modifie uniquement le nombre de places côté serveur.

```jsx
const cache = useQueryClient()
const booking = useMutation({
  mutationFn: bookPlace,
  onSuccess: () => cache.invalidateQueries({ queryKey: ['places'] })
})
```

1. Un clic sur « Réserver » appelle `booking.mutate(false)`. La valeur `false` signifie que nous ne simulons pas de refus. Le bouton est désactivé pendant l’opération.
2. Après l’écriture, la réponse gardée en mémoire indique toujours trois places. `invalidateQueries` signale que cette réponse doit être actualisée, même pendant la minute de fraîcheur.
3. La vue est ouverte. Sa requête active relit la disponibilité et affiche deux places. `onSuccess` renvoie la promesse de cette actualisation, ce qui prolonge `booking.isPending` jusqu’à sa fin.
4. Si `bookPlace` rejette la demande, `booking.isError` permet de signaler le refus. `onSuccess` ne se lance pas.

**Avant l’exercice**, imaginez maintenant deux groupes qui ont chacun leur progression. Si les deux lectures utilisent la clé `['progress']`, comment le cache peut-il savoir quelle réponse appartient à quel groupe ?

## @exercice 36

## Deux erreurs que le numéro de lecture révèle
**Le groupe B affiche Ada.** La fonction lit le bon groupe, mais les deux groupes partagent une clé. Ajoutez le groupe dans la clé. Avec l’exemple corrigé, B ouvre sa propre lecture n° 1 et affiche Lin.

**Lin reste à zéro après la validation.** L’écriture a réussi, mais la clé invalidée concerne un autre résultat. Vérifiez la clé de `onSuccess`. Un seul clic doit faire passer la lecture de Lin de 1 à 2. Évitez un second clic pour « voir si ça marche », car il pourrait enregistrer un point supplémentaire.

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
