import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Pas de proxy Vite : on veut observer deux origines différentes,
// même en développement sans Docker.
export default defineConfig({
  plugins: [react()],
  server: { port: 5174 }
})
