import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [react()],
  test: { environment: 'jsdom' },
  build: {
    modulePreload: false, cssCodeSplit: false,
    license: { fileName: 'licences.md' },
    rollupOptions: { output: { format: 'iife', entryFileNames: 'app.js', assetFileNames: 'app.[ext]' } }
  }
})
