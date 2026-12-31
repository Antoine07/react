## Afficher le compteur avec le rendu côté serveur
Le **rendu côté serveur** permet au navigateur d’afficher le contenu d’un composant avant que le JavaScript de l’application soit disponible. La différence se voit dans le HTML que le serveur envoie.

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

## Réutiliser le HTML avec hydrateRoot
L’**hydratation** permet à React de réutiliser le HTML initial et de gérer les interactions. La démonstration sépare volontairement ces deux étapes.

Cliquez sur « +1 » avant d’activer React. Le score reste à **0**. Cliquez sur « Activer React », puis à nouveau sur « +1 ». Le score passe à **1**.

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

**Pourquoi React signale-t-il un écart à l’ouverture ?** Si le HTML contient 0 et que le premier rendu du navigateur produit 1, les deux versions du compteur ne correspondent pas. Transmettez la même valeur initiale des deux côtés. Le score pourra ensuite évoluer au premier clic.

[Documentation React · hydrateRoot](https://fr.react.dev/reference/react-dom/client/hydrateRoot)
