# Atelier 38A · À la recherche des nombres amis

Fichiers de travail · `exercices/38A/App.jsx` · `exercices/38A/numbers.js` · `exercices/38A/server.js`

Créez deux pages avec TanStack Router. Sur `/`, expliquez la règle et proposez des liens vers quelques nombres. Sur `/amis/$nombre`, affichez le nombre choisi, les deux sommes successives et le verdict. Si la première somme vaut zéro, arrêtez-vous là.

Un diviseur propre est un diviseur positif autre que le nombre lui-même. Additionnez les diviseurs propres du nombre, puis recommencez avec la somme obtenue. Si vous revenez au nombre de départ en passant par un nombre différent, les deux nombres sont amis.

Dans le `loader`, lisez `params.nombre`, validez la saisie et faites le calcul. Affichez le résultat avec `useLoaderData()`, sans `useState` ni `useEffect`. Acceptez les entiers de 1 à 1 000 000 inclus. Sinon, affichez « Nombre invalide » avec `errorComponent`.

**Essais** — Ouvrez directement chaque adresse, puis rechargez la page.

| Adresse | Calcul attendu | Verdict |
|---|---|---|
| `/amis/220` | 220 → 284 → 220 | Amis |
| `/amis/42` | 42 → 54 → 66 | Pas de paire |
| `/amis/6` | 6 → 6 → 6 | Pas de paire |
| `/amis/1` | 1 → 0, arrêt du calcul | Pas de paire |
| `/amis/abc`, `/amis/0`, `/amis/1000001` | Aucun calcul | Nombre invalide |

**Prolongement facultatif** — Déplacez le calcul dans Express. Le `loader` interroge alors `GET /api/amis/220` pour 220. Prévoyez un message d’attente avec `pendingComponent` et traitez les erreurs HTTP.
