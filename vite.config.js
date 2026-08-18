import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (/three|@react-three/.test(id)) return 'three'
          if (/framer-motion|gsap/.test(id)) return 'motion'
        },
      },
    },
  },
})
