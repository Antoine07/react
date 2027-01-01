import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// En développement, le navigateur reste sur localhost:5189.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5189,
    strictPort: true,
    proxy: { '/api': 'http://127.0.0.1:3101' }
  }
})
