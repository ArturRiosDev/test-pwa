import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'robots.txt', 'apple-touch-icon.png'],
      devOptions: {enabled:false},
      workbox:{
        navigateFallback: '/index.html',
        globPatterns:['**/*.{js,css,html,ico,png,svg,jpg}']
      },
      manifest: {
        name: 'My PWA',
        short_name: 'MyPWA',
        description: 'A Vite + React PWA',
        theme_color: '#ffffff',
        background_color: '#ffffff',
         display: 'standalone',
        start_url: '/',
        icons: [
          { src: 'icons/aid-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/cage-512x512.png', sizes: '512x512', type: 'image/png' , purpose: 'maskable' }
        ],
       screenshots: [
    {
      "src": "/screenshots/mobile-480x720.png",
      "sizes": "480x720",
      "type": "image/png"
    },
    {
      "src": "/screenshots/desktop-1280x853.png",
      "sizes": "1280x853",
      "type": "image/png",
      "form_factor": "wide"
    }
  ]
      }
    })
  ],
})
