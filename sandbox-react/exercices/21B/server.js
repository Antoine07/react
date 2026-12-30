// Ce fichier s’exécute dans Express. Le middleware vérifie le cookie
// et place l’e-mail du compte connecté dans req.user.
export function addRoutes(app, requireAuth) {
  app.get('/api/private', requireAuth, (req, res) => {
    res.json({ message: 'Bonjour ' + req.user + ', vous êtes connecté' })
  })
}
