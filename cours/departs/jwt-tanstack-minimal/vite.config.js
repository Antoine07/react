import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// React se trouve sur le port 5174, Express sur le port 3001.
// Le proxy transmet les requêtes /api vers Express.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
    proxy: { '/api': 'http://127.0.0.1:3001' }
  }
})
