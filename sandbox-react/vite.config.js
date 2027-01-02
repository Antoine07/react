import { existsSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { api } from './api/api.js'
import { createLessonApi } from './api/lesson.js'
import { addRoutes } from './exercices/21B/server.js'
import { friendsApi } from './exercices/38A/server.js'
import { montyApi } from './exercices/38B/server.js'

const routes = [
  'exercices/19',
  'exercices/20',
  'exercices/21A',
  'exercices/21C',
  'exercices/21D',
  'exercices/23',
  'exercices/24',
  'exercices/37',
  'exercices/38',
  'exercices/38A',
  'exercices/38B',
  'exercices/39',
  'exercices/40',
  'exercices/41',
]
const folders = readdirSync('exercices')
  .filter((name) => /^\d{2}[A-E]?$/.test(name))
  .map((name) => 'exercices/' + name)

const input = ['index.html', ...folders.map((name) => name + '/index.html')]
  .filter((name) => existsSync(name))
  .map((name) => resolve(name))

function setup(server) {
  server.middlewares.use((request, response, next) => {
    const path = request.url.split('?')[0]
    // Seules les pages de travail 21C, 21D et 39 à 41 utilisent ce segment de route.
    const exercisePage =
      /^\/exercices\/(21C|21D|39|40|41)\/dashboard(?:\/profil|\/students(?:\/[a-zA-Z0-9_-]+)?)?\/?$/.test(
        path,
      )
    if (
      !exercisePage &&
      (path.startsWith('/dist/') ||
        /(?:^|\/)(?:ateliers|dashboard|corrections?|corrigés?|solutions?|exports)(?:\/|\.|$)/i.test(
          path,
        ))
    ) {
      response.writeHead(404).end()
      return
    }
    next()
  })
  server.middlewares.use('/exercices/21B', createLessonApi('/exercices/21B', addRoutes))
  server.middlewares.use('/exercices/21C', createLessonApi('/exercices/21C', undefined, true))
  server.middlewares.use('/exercices/21D', createLessonApi('/exercices/21D', undefined, true, true))
  server.middlewares.use('/api/amis', friendsApi)
  server.middlewares.use('/api/monty', montyApi)
  server.middlewares.use(api)
  server.middlewares.use((request, response, next) => {
    const path = request.url.split('?')[0]
    const app = routes.find((name) => path.startsWith('/' + name + '/'))
    if (
      app &&
      (!path.includes('.') ||
        /^\/exercices\/38A\/amis\/[^/]+\/?$/.test(path) ||
        /^\/exercices\/38B\/monty\/statistiques\/[^/]+\/?$/.test(path)) &&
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
        '**/ateliers/**',
        '**/dashboard/**',
        resolve('dist') + '/**',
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
