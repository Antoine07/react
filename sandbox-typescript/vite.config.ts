import { defineConfig, type PreviewServer, type ViteDevServer } from 'vite'
import react from '@vitejs/plugin-react'
import api from './api/server.js'
import { register } from './exercices/16/route'

const students = [
  { id: 1, name: 'Ada', email: 'ada@example.com' },
  { id: 2, name: 'Lin', email: 'lin@example.com' }
]

api.get('/api/students', (req, res) => {
  const mode = req.query.mode
  if (mode === 'error') return res.status(503).json({ message: 'Service indisponible' })
  if (mode === 'invalid') return res.json([{ id: 3, name: 'Camille', email: 'incomplet' }])
  res.json(mode === 'empty' ? [] : students)
})
register(api)

function setup(server: ViteDevServer | PreviewServer) {
  server.middlewares.use((req, res, next) => {
    const path = req.url?.split('?')[0] ?? ''
    if (path.startsWith('/api/')) return api(req, res)
    if (path.startsWith('/exercices/10/') && !path.includes('.') && req.headers.accept?.includes('text/html')) {
      req.url = '/exercices/10/index.html'
    }
    next()
  })
}

export default defineConfig({
  appType: 'mpa',
  plugins: [react(), { name: 'api', configureServer: setup, configurePreviewServer: setup }],
  server: {
    port: 5180, strictPort: true, host: '127.0.0.1',
    fs: { strict: true, allow: [process.cwd()], deny: ['.env', '.env.*', '**/.git/**', '**/api/**', '**/corrections/**'] },
    watch: { usePolling: process.env.WATCH_POLL === 'true' }
  },
  build: { rollupOptions: { input: ['index.html', 'preview.html', 'exercices/10/index.html'] } }
})
