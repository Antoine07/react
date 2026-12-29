## Qui peut ouvrir le tableau de bord ?
Un professeur copie le lien d’une fiche. Un visiteur ouvre le même lien. Doit-il voir les notes de l’étudiant ?

<figure class="route-map">
<figcaption>Une adresse, trois résultats possibles</figcaption>
<div class="route-url"><b>/dashboard/students/lin</b></div>
<div class="route-parts"><span>Sans connexion<strong>Se connecter</strong></span><span>Visiteur<strong>Accès refusé</strong></span><span>Professeur<strong>Fiche de Lin</strong></span></div>
</figure>

**L’authentification** répond à la question « Qui est connecté ? ». **L’autorisation** répond à « Cette personne peut-elle lire cette fiche ? ».

TanStack Router décide quelle page présenter. L’API vérifie les droits à chaque lecture et à chaque modification des données privées.

[Routes protégées et contrôle côté serveur](https://tanstack.com/router/latest/docs/framework/react/guide/authenticated-routes)

## Outlet · Garder le menu quand la page change
Le menu reste visible pendant que le contenu passe de l’accueil au profil. On place le menu dans le composant parent.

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
Une personne ouvre directement `/dashboard/profil`. Le routeur vérifie d’abord la session sur la route parente.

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
Le compte visiteur peut ouvrir son profil. Il ne peut pas lire les scores. La règle sur le rôle concerne donc uniquement la branche des étudiants.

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
Le professeur voit deux étudiants. Ada a validé 2 exercices sur 5 et Lin 1 sur 5. La promotion a donc validé **3 exercices sur 10, soit 30 %**.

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
Le professeur se déconnecte. Le visiteur utilise le même navigateur et clique sur « Précédent ». Les scores doivent rester invisibles.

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
