export const basepath = '/exercices/21D'
export function apiFetch(path, options) {
  return fetch(basepath + path, options)
}

// Le tableau de bord utilise cette fonction pour GET /api/me et GET /api/private.
// apiFetch ajoute automatiquement le préfixe de l’exercice.
export async function requestWithRefresh(path) {
  return apiFetch(path)
}
