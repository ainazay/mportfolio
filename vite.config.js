import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './',
  // Ensure React Router works properly
  build: {
    rollupOptions: {
      output: {
        manualChunks: undefined
      }
    }
  }
})

