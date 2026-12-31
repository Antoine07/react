## Qui peut ouvrir le tableau de bord ?
Un professeur envoie le lien de la fiche de Lin à un collègue. Le lien arrive aussi chez un visiteur. Si les deux ouvrent exactement la même adresse, comment décider qui pourra lire les scores ?

<figure class="route-map">
<figcaption>Une adresse, trois résultats possibles</figcaption>
<div class="route-url"><b>/dashboard/students/lin</b></div>
<div class="route-parts"><span>Sans connexion<strong>Se connecter</strong></span><span>Visiteur<strong>Accès refusé</strong></span><span>Professeur<strong>Fiche de Lin</strong></span></div>
</figure>

**L’authentification** répond à la question « Qui est connecté ? ». **L’autorisation** répond à « Cette personne peut-elle lire cette fiche ? ».

TanStack Router décide quelle page présenter. L’API vérifie les droits à chaque lecture et à chaque modification des données privées.

[Routes protégées et contrôle côté serveur](https://tanstack.com/router/latest/docs/framework/react/guide/authenticated-routes)

## Outlet · Garder le menu quand la page change
Vous passez de l’accueil à « Mon compte ». Le contenu change, mais le menu appartient aux deux pages. Où l’écrire pour éviter de le répéter dans chaque composant ?

```text
/connexion
/refus
/dashboard
  ├─ /            Accueil
  ├─ profil       Mon compte
  └─ students     Étudiants
       └─ $id     Fiche
```

```jsx
import { Link, Outlet } from '@tanstack/react-router'

function DashboardLayout() {
  return <>
    <nav>
      <Link to="/dashboard">Accueil</Link>
      <Link to="/dashboard/profil">Profil</Link>
    </nav>
    <Outlet />
  </>
}
```

`Outlet` marque l’endroit où React affiche la page enfant. À l’adresse `/dashboard/profil`, le profil apparaît sous le menu.

```jsx
const profileRoute = createRoute({
  getParentRoute: () => dashboardRoute,
  path: 'profil',
  component: Profile
})
```

Le chemin `profil` complète celui du parent. Dans l’arbre, `dashboardRoute.addChildren([profileRoute])` rattache le profil au tableau de bord.

**Si seul le menu apparaît**, vérifiez la présence de `<Outlet />` et le rattachement de la page enfant à son parent.

## beforeLoad · Contrôler l’entrée dans un espace privé
Une personne a enregistré `/dashboard/profil` dans ses favoris. Elle peut donc ouvrir son profil sans passer par l’accueil. Pour couvrir tous les chemins d’accès, placez la vérification sur leur parent commun, `/dashboard`.

```jsx
import { createRoute, redirect } from '@tanstack/react-router'

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  beforeLoad: async ({ context }) => {
    const user = await context.auth.currentUser()
    if (!user) throw redirect({ to: '/connexion' })
    return { user }
  },
  component: DashboardLayout
})
```

`auth` est un service de l’application transmis au routeur avec `createRouter({ routeTree, context: { auth } })`. Sa fonction `currentUser()` interroge l’API et renvoie la personne connectée ou `null` si la session est absente ou expirée.

La redirection interrompt le chargement des pages enfants. Sinon, elles reçoivent `user` dans leur contexte. Une panne réseau doit donner un message d’erreur distinct.

## @exercice 39

## 401 ou 403 · Pourquoi l’accès est-il refusé ?
Une personne connectée peut consulter son profil et se voir refuser les scores. La session est valide. C’est le rôle qui compte ici. Ajoutons ce second contrôle sur la route `students` pour qu’il s’applique aussi aux fiches.

```jsx
beforeLoad: ({ context }) => {
  if (context.user.role !== 'prof') {
    throw redirect({ to: '/refus' })
  }
}
```

Masquer le lien « Étudiants » ne suffit pas. Même si la requête arrive directement à l’API, elle doit vérifier la session et le rôle avant de renvoyer les scores.

| Réponse de `GET /api/eleves` | Signification | Page attendue |
|---|---|---|
| `401` | Session absente ou expirée | Connexion |
| `403` | Compte reconnu, droits insuffisants | Accès refusé |
| `200` | Lecture autorisée | Liste des étudiants |

**Erreur fréquente** — Renvoyer le visiteur au formulaire après un `403`. Se reconnecter avec le même compte ne change pas ses droits.

[Contrôler les autorisations à chaque requête](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)

## @exercice 40

## Comment calculer les statistiques ?
Ada a validé 2 exercices sur 5 et Lin 1 sur 5. Au total, le groupe a validé **3 exercices sur 10, soit 30 %**. Vous tapez « Lin ». Sa progression individuelle est de 20 %. Quel pourcentage doit rester dans le bilan du groupe ?

<figure class="route-map">
<figcaption>Tableau de bord du professeur</figcaption>
<div class="route-parts"><span>Étudiants<strong>2</strong></span><span>Validations<strong>3 sur 10</strong></span><span>Progression<strong>30 %</strong></span></div>
<div class="route-line"><b>Ada</b><span>2 sur 5</span></div>
<div class="route-line"><b>Lin</b><span>1 sur 5</span></div>
</figure>

```jsx
const total = students.reduce((sum, student) => sum + student.completed, 0)
const capacity = students.length * 5
const percent = capacity ? Math.round(100 * total / capacity) : 0
```

La recherche change les lignes visibles. Les statistiques utilisent toujours la liste complète. Si le groupe est vide, le taux vaut 0 %.

## Déconnexion · Que deviennent les données ?
Le professeur se déconnecte. Un visiteur prend sa place sur le même navigateur et clique sur « Précédent ». Même si l’API refuse toute nouvelle lecture, une ancienne réponse peut encore se trouver dans le cache. Comment éviter d’afficher les scores des étudiants ?

| Moment | Comportement attendu |
|---|---|
| Connexion | L’application garde le jeton en mémoire. |
| Lecture | L’API vérifie le jeton et le rôle. Query conserve la réponse pour cette session. |
| Déconnexion | L’application retire l’accès privé, annule les lectures en cours et efface les données privées. |
| Retour en arrière | Le routeur vérifie à nouveau la session avant d’afficher les pages privées. |

Pour des clés commençant par `'private'`, TanStack Query permet de cibler les lectures concernées.

```js
await queryClient.cancelQueries({ queryKey: ['private'] })
queryClient.removeQueries({ queryKey: ['private'] })
```

Si une requête reçoit `401` pendant la consultation, appliquez le même nettoyage. Une erreur réseau seule ne prouve pas que la session a expiré.

**Limite de l’exemple** — L’API pédagogique délivre un jeton valable cinq minutes. Le retirer du navigateur termine la session locale. Une copie du jeton reste valable jusqu’à son expiration.

[Gestion du cache avec QueryClient](https://tanstack.com/query/latest/docs/reference/QueryClient)

## @exercice 41
