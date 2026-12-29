## Qui construit le HTML du compteur ?
Vous ouvrez la page sur une connexion lente. Le JavaScript de l’application arrive après le HTML. Que voyez-vous pendant l’attente ?

**Dans notre projet Vite**, le navigateur reçoit un emplacement vide. Il affiche le compteur quand le JavaScript s’exécute.

```html
<div id="root"></div>
```

**Avec le rendu côté serveur** (*Server-Side Rendering*, ou **SSR**), le serveur exécute le composant React à la demande et envoie son HTML. Le navigateur peut déjà afficher le score et le bouton.

```html
<div id="root">
  <div class="counter">
    <output aria-label="Score">0</output>
    <button type="button">+1</button>
  </div>
</div>
```

Le bouton est visible. Pour que le clic ajoute un point, il faut encore relier le composant à ce HTML. C’est l’**hydratation**.

<details><summary>Comment React produit-il le HTML côté serveur ?</summary>

```jsx
import { renderToString } from 'react-dom/server'
import Counter from './Counter.jsx'

const html = renderToString(<Counter />)
```

`html` contient le texte HTML du compteur. Le serveur l’insère dans `#root` avant d’envoyer la page.

[Documentation React · renderToString](https://fr.react.dev/reference/react-dom/server/renderToString)

</details>

## createRoot ou hydrateRoot ?
Cliquez sur « +1 ». Le score reste à **0**. Cliquez sur « Activer React », puis à nouveau sur « +1 ». Le score passe à **1**. Pourquoi le bouton était-il visible dès le début ?

<iframe title="Le compteur avant et après hydratation" src="exemples/hydratation.html" style="height:190px"></iframe>

Pour cette démo, React a produit le HTML une fois, lors de la génération du cours. Le bouton est donc visible dès l’ouverture. **L’hydratation** relie ce bouton au code React qui gère les clics.

- **Avec `createRoot`**, on part d’un conteneur vide. `root.render` y affiche le compteur, comme dans notre projet Vite.
- **Avec `hydrateRoot`**, le navigateur réutilise le HTML que React a déjà produit sur le serveur ou lors de la génération du site.

<details><summary>Voir le code côté navigateur</summary>

```jsx
import { useState } from 'react'
import { hydrateRoot } from 'react-dom/client'

function Counter() {
  const [count, setCount] = useState(0)
  return <div className="counter">
    <output aria-label="Score">{count}</output>
    <button type="button" onClick={() => setCount(count + 1)}>+1</button>
  </div>
}

const container = document.getElementById('root')
hydrateRoot(container, <Counter />)
```

Le serveur et le navigateur utilisent le même composant. En pratique, on appelle `hydrateRoot` dès que le script est prêt. Le bouton « Activer React » sert uniquement à observer les deux étapes.

</details>

**Erreur à éviter** — Si le HTML indique 0 et que le composant démarre à 1, React signale un écart en développement. Utilisez la même valeur initiale des deux côtés.

[Documentation React · hydrateRoot](https://fr.react.dev/reference/react-dom/client/hydrateRoot)
