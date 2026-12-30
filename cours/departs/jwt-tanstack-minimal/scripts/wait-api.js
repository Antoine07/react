// Ne démarre Vite que lorsque l'API répond.
// Cela évite une erreur si /dashboard est ouvert dès le démarrage.
for (let i = 0; i < 80; i++) {
  try {
    const response = await fetch('http://127.0.0.1:3001/api/public',
      { signal: AbortSignal.timeout(1000) })
    if (response.ok) process.exit(0)
  } catch { /* L'API n'est pas encore prête. */ }
  await new Promise(resolve => setTimeout(resolve, 250))
}
console.error('API indisponible sur le port 3001.')
process.exit(1)
