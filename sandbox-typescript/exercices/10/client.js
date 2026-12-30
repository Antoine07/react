// Ce service encapsule fetch UNIQUEMENT pour les requêtes privées.
// Le navigateur transmet les cookies HttpOnly lui-même, à l’API du projet.
export async function requestWithRefresh(url, options = {}) {
  // 1. Envoyer la requête initiale.
  const response = await fetch(url, options)

  // 2. Si le serveur n'a pas répondu 401, ne rien renouveler.
  if (response.status !== 401) return response

  // 3. Demander un nouvel Access Token.
  // Le navigateur envoie automatiquement le cookie refresh_token.
  const refresh = await fetch('/api/refresh', { method: 'POST' })

  // 4. Si le Refresh Token est invalide, rendre le 401 au composant/routeur.
  if (refresh.status === 401) return response

  // Une panne de l'API est différente d'une déconnexion.
  if (!refresh.ok) throw new Error('Renouvellement impossible')

  // 5. Le nouveau cookie est enregistré : rejouer la requête une seule fois.
  return fetch(url, options)
}
