import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './',
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  build: {
    // Increase asset inline limit so small SVGs are inlined
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        // Chunk JS by vendor for better caching
        manualChunks(id) {
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/')) {
            return 'react'
          }
        },
      },
    },
  },
  server: {
    port: 5173,
    open: false,
  },
})
