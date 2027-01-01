// Point d’entrée local uniquement. Vercel utilise index.js.
import app from './index.js'

app.listen(3101, '127.0.0.1', () => {
  console.log('API sur http://127.0.0.1:3101')
})
