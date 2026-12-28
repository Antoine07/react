import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { api } from './api.js'

function registerApi(server) {
  server.middlewares.use(api)
}

export default defineConfig({
  plugins: [react(), {
    name: 'suivi-local',
    configureServer: registerApi,
    configurePreviewServer: registerApi
  }],
  test: { environment: 'jsdom' }
})
