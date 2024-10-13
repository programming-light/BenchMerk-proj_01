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
        description: 'BCONSBD Dashboard Application',
        theme_color: '#ffffff',
        background_color: '#ffffff',
        display: 'standalone',
        orientation: 'portrait',
        icons: [
          {
            src: 'BMCLlogo.webp', // Your icon inside the public folder
            sizes: '192x192',
            type: 'image/webp',
          },
          {
            src: 'BMCLlogo.webp',
            sizes: '512x512',
            type: 'image/webp',
          },
        ],
        start_url: '/dashboard',
        scope: '/',
        lang: 'en-US',
        dir: 'ltr',

      },
    }),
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
