## Qui doit retenir la sélection ?
Un formateur choisit un étudiant sur une carte. Un bandeau, ailleurs dans la page, doit aussitôt afficher le nom choisi. Depuis le bandeau, le formateur peut aussi effacer la sélection.

**Avant de coder**, dessinez les cartes, le bandeau et leur parent. Où placeriez-vous `useState` pour que les deux cartes et le bandeau voient le même nom ?

<details><summary>Vérifier mon raisonnement</summary>

Le parent commun peut conserver `selectedName`. Il transmet le nom et les fonctions de modification par les props. Pour trois composants proches, cette solution suffit.

Si des composants intermédiaires se contentent de transmettre ces props sur plusieurs niveaux, un contexte peut distribuer la valeur du parent. Avec Zustand, un magasin partagé, appelé *store*, fournit directement à chaque composant les valeurs et actions qui l’intéressent.

</details>

Si la solution avec le parent reste difficile à expliquer, reprenez [les compteurs indépendants](etat.html#3) puis [le partage avec un contexte](contexte.html). Vous pouvez revenir ici après la soutenance.

## Une sélection, trois composants
Un **store** rassemble les données partagées et les actions qui les modifient. Un **sélecteur** indique quelle partie du store un composant veut lire. Avant de cliquer, repérez les deux endroits qui doivent réagir à une sélection.

Cliquez sur **Ada**, puis sur **Lin**. Observez la coche sur la carte et le texte du bandeau. Cliquez sur **Effacer la sélection**. La coche disparaît et le bandeau indique « aucune ».

@atelier choice 255 Sélection partagée entre deux cartes et un bandeau

Ouvrez `StudentChoice.jsx` dans le dossier `ateliers` de la sandbox ou dans `src` de [l’archive des ateliers](exemples/ateliers.zip). Zustand 5 y est déjà installé.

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
Voici ce que lit chaque composant dans `StudentChoice.jsx`.

```jsx
function StudentCard({ name }) {
  const selected = useSelection(state => state.selectedName === name)
  const selectStudent = useSelection(state => state.selectStudent)
  return <button aria-pressed={selected} onClick={() => selectStudent(name)}>
    {selected ? '✓ ' : ''}{name}
  </button>
}
```

La fonction donnée à `useSelection` s’appelle un **sélecteur**. Pour la carte de Lin, elle répond à la question « Lin est-elle sélectionnée ? ». Le bandeau a besoin du nom lui-même et lit `useSelection(state => state.selectedName)`.

| Action | Carte Ada | Carte Lin | Bandeau |
|---|---|---|---|
| Cliquer sur Ada | vrai | faux | Ada |
| Cliquer sur Lin | faux | vrai | Lin |
| Effacer | faux | faux | aucune |

Après l’effacement, le sélecteur d’Ada donne encore `false`. Ce changement du store ne déclenche donc pas à lui seul un nouveau rendu de sa carte. Son parent pourrait toujours la refaire rendre.

**À vous** — Comment conserver plusieurs favoris simultanément ? Un tableau d’identifiants permet de retrouver les personnes dans la liste d’origine, même si leurs noms changent.

## @exercice 35

## Pourquoi le compteur peut-il rester bloqué ?
**Symptôme.** Après l’ajout de Lin, la vue et le compteur ne concordent plus. Un clic sur un autre bouton fait parfois apparaître le changement.

**Cause.** Avec `state.ids.push(id)`, le tableau est modifié sur place. Un composant abonné à `state.ids` reçoit la même référence et peut manquer la mise à jour. Et `push` renvoie un nombre, donc `ids: state.ids.push(id)` remplacerait le tableau par sa longueur.

**Correction.** Créez un nouveau tableau dans `set`. Gardez uniquement les identifiants dans le store et déduisez le compteur de leur longueur.

**Test.** Ajoutez Lin, retirez-la puis ajoutez-la de nouveau. Une seule carte doit apparaître dans les favoris. Rechargez complètement la page. Le compteur revient à zéro, car ce store vit uniquement en mémoire.

**Défi facultatif.** Ajoutez une action « Tout retirer ». Elle doit vider les favoris depuis la navigation et se désactiver à zéro. Vérifiez que la liste complète reste intacte.

[Référence Zustand · create et les sélecteurs](https://zustand.docs.pmnd.rs/reference/apis/create) · [Suite facultative · Lire et actualiser les données du serveur](tanstack-query.html)
