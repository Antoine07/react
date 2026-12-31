## Partager un état avec Zustand
**Zustand** est une bibliothèque de gestion d’état. Elle permet à plusieurs composants de lire et de modifier une même donnée, même si ces composants sont éloignés dans l’arbre React.

Prenons une liste d’étudiants. Une carte permet de choisir une personne et un bandeau affiche son nom. Les deux composants doivent rester synchronisés quand vous effacez la sélection depuis le bandeau.

### Choisir où conserver la sélection

Si le bandeau et les cartes ont un parent commun proche, vous pouvez [remonter l’état](dashboard.html) dans ce parent. Lorsque plusieurs composants intermédiaires doivent transmettre la sélection, vous pouvez aussi utiliser [le contexte](contexte.html) ou un **store** Zustand.

Un store regroupe les données et les actions qui permettent de les modifier. Chaque composant choisit les données auxquelles il s’abonne.

### Installer Zustand

Dans un projet React avec Vite, exécutez la commande suivante.

```bash
npm install zustand@5
```

Vous pouvez aussi retrouver l’exemple complet dans `src/StudentChoice.jsx` de [l’archive des ateliers](exemples/ateliers.zip).

## Créer un store
La sélection contient un prénom et deux actions. `selectStudent` enregistre le prénom choisi. `clearSelection` le remplace par une chaîne vide.

@schema store

Cliquez sur **Ada**, puis sur **Lin**. Observez la coche sur la carte et le texte du bandeau. Cliquez sur **Effacer la sélection**. La coche disparaît et le bandeau indique « aucune ».

@atelier choice 255 Sélection partagée entre deux cartes et un bandeau

Dans un projet Vite, placez ce code au début de **`src/App.jsx`**, en dehors des composants.

```jsx
import { create } from 'zustand'

const useSelection = create(set => ({
  selectedName: '',
  selectStudent: name => set({ selectedName: name }),
  clearSelection: () => set({ selectedName: '' })
}))
```

Le fichier crée le store une seule fois, en dehors des composants. `create` renvoie un Hook. `selectedName` est la donnée partagée. Les deux fonctions sont les actions qui la modifient avec `set`.

## Lire la sélection depuis deux composants
La fonction que vous passez à `useSelection` s’appelle un **sélecteur**. Elle précise la partie du store dont le composant a besoin. Ajoutez cette carte à la suite du store dans `src/App.jsx`.

```jsx
function StudentCard({ name }) {
  const selected = useSelection(state => state.selectedName === name)
  const selectStudent = useSelection(state => state.selectStudent)
  return <button aria-pressed={selected} onClick={() => selectStudent(name)}>
    {selected ? '✓ ' : ''}{name}
  </button>
}
```

Chaque carte lit un booléen pour savoir si elle doit afficher une coche. Le bandeau, lui, lit le prénom complet. Complétez le fichier avec les deux composants suivants.

```jsx
function Summary() {
  const name = useSelection(state => state.selectedName)
  const clear = useSelection(state => state.clearSelection)
  return <>
    <p>Sélection · {name || 'aucune'}</p>
    <button onClick={clear}>Effacer la sélection</button>
  </>
}

export default function App() {
  return <>
    <StudentCard name="Ada" />
    <StudentCard name="Lin" />
    <Summary />
  </>
}
```

Lancez `npm run dev`. Le tableau indique le résultat du sélecteur de chaque carte et le texte du bandeau.

| Action | Carte Ada | Carte Lin | Bandeau |
|---|---|---|---|
| Cliquer sur Ada | vrai | faux | Ada |
| Cliquer sur Lin | faux | vrai | Lin |
| Effacer | faux | faux | aucune |

Après l’effacement, le sélecteur d’Ada donne encore `false`. Ce changement du store ne déclenche donc pas à lui seul un nouveau rendu de sa carte. Un rendu de son parent peut toutefois entraîner un nouveau rendu de la carte.

**À vous** — Comment conserver plusieurs favoris simultanément ? Un tableau d’identifiants permet de retrouver les personnes dans la liste d’origine, même si leurs noms changent.

## @exercice 35

## Mettre à jour un tableau dans le store
Lorsque vous ajoutez une personne aux favoris, le composant qui lit `state.ids` doit recevoir un nouveau tableau pour détecter le changement.

`state.ids.push(id)` modifie le tableau sur place. Pour le sélecteur, la référence reste la même. Avec `set(state => ({ ids: [...state.ids, id] }))`, le store fournit un nouveau tableau.

Calculez ensuite le nombre de favoris avec `ids.length`. Après l’ajout de Lin, le compteur affiche **1**. Après son retrait, il revient à **0**.

[Créer un store Zustand](https://zustand.docs.pmnd.rs/reference/apis/create) · [TanStack Query](tanstack-query.html)
