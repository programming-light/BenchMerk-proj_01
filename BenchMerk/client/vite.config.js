import path from 'path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { visualizer } from 'rollup-plugin-visualizer';
import viteCompression from 'vite-plugin-compression';
import compression from 'rollup-plugin-gzip';
export default defineConfig({
  plugins: [
    react(),
    visualizer({
      open: true, // Automatically open the report in the browser
      filename: 'temp/bundle-analysis.html', // Specify the output file path
      template: 'treemap', // Choose visualization type
    }),
    compression({
      verbose: true,
      disable: false,
      threshold: 10240,
      minRatio: 0.8
    }),
    viteCompression({ algorithm: 'gzip' }), // Enable gzip compression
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
            if (id.includes('react')) return 'react'; // Create a separate chunk for React
            if (id.includes('some-large-library')) return 'some-large-library'; // Separate other large libraries
            // No return statement here, other node_modules will be included in the main chunk
          }
        },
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
