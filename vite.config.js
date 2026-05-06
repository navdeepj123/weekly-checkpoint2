import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// Vite configuration with PWA plugin for service worker and caching
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      // Service worker file located in public folder
      srcDir: 'public',
      filename: 'service-worker.js',
      strategies: 'injectManifest',
      injectManifest: {
        swSrc: 'public/service-worker.js',
        swDest: 'dist/service-worker.js',
      },
      manifest: {
        name: 'Offline Notes App',
        short_name: 'Notes',
        description: 'A simple offline notes app using IndexedDB',
        theme_color: '#ffffff',
        icons: [
          {
            src: 'vite.svg',
            sizes: '192x192',
            type: 'image/svg+xml'
          }
        ]
      }
    })
  ],
})