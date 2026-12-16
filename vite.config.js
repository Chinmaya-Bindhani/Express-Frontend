import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
      '/complete': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
      '/disconnect': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
      '/login/google-oauth2/': {
       target: 'http://127.0.0.1:8000',
      changeOrigin: true,
      },
    },
  },
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})