import { existsSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { api } from './api/api.js'

const routes = ['dashboard', 'exercices/19', 'exercices/20', 'exercices/23', 'exercices/24']
const folders = [
  'ateliers',
  'dashboard',
  ...readdirSync('exercices').map((name) => 'exercices/' + name),
]
const input = ['index.html', ...folders.map((name) => name + '/index.html')]
  .filter((name) => existsSync(name))
  .map((name) => resolve(name))

function setup(server) {
  server.middlewares.use((request, response, next) => {
    const path = request.url.split('?')[0]
    if (/(?:^|\/)(?:corrections?|solutions?|exports)(?:\/|\.|$)/i.test(path)) {
      response.writeHead(404).end()
      return
    }
    next()
  })
  server.middlewares.use(api)
  server.middlewares.use((request, response, next) => {
    const path = request.url.split('?')[0]
    const app = routes.find((name) => path.startsWith('/' + name + '/'))
    if (
      app &&
      !path.includes('.') &&
      existsSync(app + '/index.html') &&
      request.headers.accept?.includes('text/html')
    ) {
      request.url = '/' + app + '/index.html'
    }
    next()
  })
}

export default defineConfig({
  appType: 'mpa',
  plugins: [
    react(),
    {
      name: 'sandbox-api',
      configureServer: setup,
      configurePreviewServer: setup,
    },
  ],
  server: {
    port: 5173,
    strictPort: true,
    fs: {
      strict: true,
      allow: [resolve('.')],
      deny: [
        '.env',
        '.env.*',
        '*.{crt,pem}',
        '**/.git/**',
        '**/exports/**',
        '**/correction/**',
        '**/corrections/**',
        '**/Solution.jsx',
        '**/*-formateur.zip',
      ],
    },
    watch: {
      usePolling: process.env.WATCH_POLL === 'true',
      interval: 350,
      ignored: ['**/exports/**', '**/coverage/**', '**/correction/**', '**/corrections/**'],
    },
  },
  build: { rollupOptions: { input } },
  test: {
    environment: 'jsdom',
    exclude: [
      '**/node_modules/**',
      'dist/**',
      'exports/**',
      '**/correction/**',
      '**/corrections/**',
    ],
  },
})
