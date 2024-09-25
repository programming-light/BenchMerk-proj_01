import path from 'path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    react()
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  base: '',
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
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
