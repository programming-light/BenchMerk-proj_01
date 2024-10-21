import path from 'path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { visualizer } from 'rollup-plugin-visualizer';
import viteCompression from 'vite-plugin-compression';
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer';
import { webfontDownload } from 'vite-plugin-webfont-dl';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    ViteImageOptimizer({
      png: {
        quality: [0.6, 0.8],
      },
      jpeg: {
        quality: 75,
      },
      svg: { quality: 90 },
    }),
    webfontDownload([
      'https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&display=swap',
    ]),
    visualizer({
      open: true, // Automatically open the report in the browser
      filename: 'temp/bundle-analysis.html', // Specify the output file path
      template: 'treemap', // Choose visualization type
    }),
    viteCompression({
      algorithm: 'gzip',
      ext: '.gz',
      deleteOriginFile: false,
      threshold: 10240,
      compressionOptions: { level: 9 },
    }),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'BCONSBD DASHBOARD',
        short_name: 'BCONSBD',
        description: {
          "en": "BCONSBD Dashboard Application",
          "bn": "BCONSBD ড্যাশবোর্ড অ্যাপ্লিকেশন"
        },
        theme_color: '#ffffff',
        background_color: '#ffffff',
        display: 'standalone',
        display_override: ['fullscreen', 'standalone', 'minimal-ui'],
        orientation: 'portrait',
        icons: [
          {
            src: 'logo-2.webp',
            sizes: '192x192',
            type: 'image/webp',
          },
          {
            src: 'logo-2.webp',
            sizes: '512x512',
            type: 'image/webp',
          }
        ],
        categories: 'Company Management Software',

        shortcuts: [
          {
            name: {
              "en": "Open Dashboard",
              "bn": "ড্যাশবোর্ড খুলুন"
            },
            short_name: {
              "en": "Dashboard",
              "bn": "ড্যাশবোর্ড"
            },
            description: {
              "en": "Go to dashboard",
              "bn": "ড্যাশবোর্ডে যান"
            },
            url: "/dashboard",
            icons: [{ "src": "logo-2.webp", "sizes": "192x192" }]
          },
        ],
        start_url: '/dashboard',
        scope: '/',
        lang: 'en-US',  // Default language
        dir: 'ltr',     // Left-to-right text direction
        prefer_related_applications: true,
        related_applications: [
          {
            platform: "play",
            url: "https://play.google.com/store/apps/details?id=com.bconsbd.dashboard",
            id: "com.bconsbd.dashboard"
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,jpg,svg,webp,json}'],
        runtimeCaching: [
          {
            urlPattern: new RegExp(`^https://banchmark.vercel.app/api/v1/`),
            handler: 'NetworkFirst',
            options: {
              cacheName: 'api-cache-v1', // Versioned cache name
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60 * 60 * 24, // Cache for 24 hours
              },
              networkTimeoutSeconds: 5, // Give network a little time before falling back
            },
          },
          // Example for caching images with a cache-first strategy
          {
            urlPattern: new RegExp('.*\\.(?:png|jpg|jpeg|svg|webp)$'),
            handler: 'CacheFirst',
            options: {
              cacheName: 'image-cache',
              expiration: {
                maxEntries: 100,
                maxAgeSeconds: 30 * 24 * 60 * 60, // Cache for 30 days
              },
            },
          },
        ],
      },
    })

  ],

  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  base: '',
  build: {
    outDir: 'dist', // Output directory for the production build
    sourcemap: false,
    chunkSizeWarningLimit: 500,// Increase warning limit to 1000 kB
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'), // Entry point for your application
      },
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react')) return 'react-vendor';
            if (id.includes('@radix-ui')) return 'radix-vendor';
            if (id.includes('chart.js') || id.includes('react-chartjs-2')) return 'chart-libs';
            if (id.includes('swiper')) return 'swiper';
            if (id.includes('redux') || id.includes('@reduxjs/toolkit')) return 'redux';
            if (id.includes('lottie')) return 'lottie';
            if (id.includes('crypto-js')) return 'crypto-js';
            if (id.includes('dropbox')) return 'dropbox';
            if (id.includes('lucide-react')) return 'lucide-icons';

          }
        }

      },

    },
  },
  server: {
    proxy: {
      '/api/imgbb': {
        target: 'https://api.imgbb.com/1/upload',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/imgbb/, ''),
      },
      '/api': {
        target: 'https://benchmerk.up.railway.app/api/v1/', // Your backend server
        changeOrigin: true,
        secure: false, // For development purposes, otherwise can be `true`
        rewrite: (path) => path.replace(/^\/api/, '') // Optionally remove the `/api` prefix
      }
    },
  }
});
