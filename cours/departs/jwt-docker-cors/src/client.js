// URL publique de l'API : en Docker, http://localhost:8081.
// En développement sans Docker, l'API répond directement sur le port 3001.
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001'

// Toutes les requêtes passent ici (login, logout, refresh et données).
// Avec deux origines, credentials: 'include' est indispensable aux cookies.
export function apiFetch(path, options = {}) {
  return fetch(API_URL + path, {
    ...options,
    credentials: 'include'
  })
}

// Ce service ajoute le renouvellement uniquement aux requêtes privées.
export async function requestWithRefresh(url, options = {}) {
  // 1. Envoyer la requête initiale.
  const response = await apiFetch(url, options)

  // 2. Si le serveur n'a pas répondu 401, ne rien renouveler.
  if (response.status !== 401) return response

  // 3. Demander un nouvel Access Token.
  // Le navigateur envoie automatiquement le cookie refresh_token.
  const refresh = await apiFetch('/api/refresh', { method: 'POST' })

  // 4. Si le Refresh Token est invalide, rendre le 401 au composant/routeur.
  if (refresh.status === 401) return response

  // Une panne de l'API est différente d'une déconnexion.
  if (!refresh.ok) throw new Error('Renouvellement impossible')

  // 5. Le nouveau cookie est enregistré : rejouer la requête une seule fois.
  return apiFetch(url, options)
}
