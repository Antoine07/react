## Qui doit retenir la sélection ?
Vous cliquez sur la carte de Lin. Une coche apparaît sur sa carte et le bandeau affiche « Lin ». Depuis le bandeau, vous effacez la sélection. Comment la carte apprend-elle qu’elle doit retirer sa coche ?

Si chaque composant garde sa propre copie du prénom, les deux copies peuvent se contredire. Où placeriez-vous un seul `useState` accessible aux deux cartes et au bandeau ?

<details><summary>Vérifier mon raisonnement</summary>

Le parent commun peut conserver `selectedName`. Il transmet le nom et les fonctions de modification par les props. Pour trois composants proches, cette solution suffit.

Si plusieurs composants intermédiaires transmettent le même choix, le contexte devient utile. Avec Zustand, chaque vue peut aussi lire directement la valeur qui l’intéresse dans un store partagé.

</details>

Si la solution avec le parent reste difficile à expliquer, reprenez [les compteurs indépendants](etat.html#3) puis [le partage avec un contexte](contexte.html). Vous pouvez revenir ici après la soutenance.

## Une sélection, trois composants
Imaginons maintenant que le bandeau soit dans l’en-tête du site et les cartes au fond d’une liste. Avec Zustand, les trois composants peuvent consulter une même sélection. L’objet qui conserve le prénom et les actions pour le changer s’appelle un **store**.

@schema store

Cliquez sur **Ada**, puis sur **Lin**. Observez la coche sur la carte et le texte du bandeau. Cliquez sur **Effacer la sélection**. La coche disparaît et le bandeau indique « aucune ».

@atelier choice 255 Sélection partagée entre deux cartes et un bandeau

Ouvrez `src/StudentChoice.jsx` dans [l’archive des ateliers](exemples/ateliers.zip). Zustand 5 y est déjà installé.

```jsx
import { create } from 'zustand'

const useSelection = create(set => ({
  selectedName: '',
  selectStudent: name => set({ selectedName: name }),
  clearSelection: () => set({ selectedName: '' })
}))
```

Le fichier crée le store une seule fois, en dehors des composants. `create` renvoie un Hook. `selectedName` est la donnée partagée. Les deux fonctions sont les actions qui la modifient avec `set`.

## Suivre un clic sur Lin
Quand vous cliquez sur Lin, la carte appelle `selectStudent('Lin')`. Le store remplace le prénom sélectionné. Comment chaque carte sait-elle si elle doit afficher une coche ?

Dans `StudentChoice.jsx`, la fonction passée à `useSelection` choisit ce que le composant lit dans le store. On l’appelle un **sélecteur**.

```jsx
function StudentCard({ name }) {
  const selected = useSelection(state => state.selectedName === name)
  const selectStudent = useSelection(state => state.selectStudent)
  return <button aria-pressed={selected} onClick={() => selectStudent(name)}>
    {selected ? '✓ ' : ''}{name}
  </button>
}
```

La carte de Lin lit un booléen, `state.selectedName === 'Lin'`. Le bandeau lit le prénom complet. Ces deux sélecteurs consultent le même store.

| Action | Carte Ada | Carte Lin | Bandeau |
|---|---|---|---|
| Cliquer sur Ada | vrai | faux | Ada |
| Cliquer sur Lin | faux | vrai | Lin |
| Effacer | faux | faux | aucune |

Après l’effacement, le sélecteur d’Ada donne encore `false`. Ce changement du store ne déclenche donc pas à lui seul un nouveau rendu de sa carte. Son parent pourrait toujours la refaire rendre.

**À vous** — Comment conserver plusieurs favoris simultanément ? Un tableau d’identifiants permet de retrouver les personnes dans la liste d’origine, même si leurs noms changent.

## @exercice 35

## Pourquoi le compteur de favoris reste-t-il bloqué ?
Vous ajoutez Lin aux favoris. Le tableau contient bien son identifiant, mais le compteur reste à zéro. Le sélecteur `state => state.ids` a-t-il reçu un autre tableau ?

`state.ids.push(id)` modifie le tableau sur place. Pour le sélecteur, la référence reste la même. Avec `set(state => ({ ids: [...state.ids, id] }))`, le store fournit un nouveau tableau.

Calculez ensuite le nombre de favoris avec `ids.length`. Après l’ajout de Lin, le compteur affiche **1**. Après son retrait, il revient à **0**.

[Créer un store Zustand](https://zustand.docs.pmnd.rs/reference/apis/create) · [TanStack Query](tanstack-query.html)
