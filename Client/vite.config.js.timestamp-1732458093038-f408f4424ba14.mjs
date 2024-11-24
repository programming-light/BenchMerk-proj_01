// vite.config.js
import path from "path";
import react from "file:///E:/Neshakhor%20Programmer/Programming%20Light/BenchMerk-proj_01/Client/node_modules/@vitejs/plugin-react/dist/index.mjs";
import { defineConfig } from "file:///E:/Neshakhor%20Programmer/Programming%20Light/BenchMerk-proj_01/Client/node_modules/vite/dist/node/index.js";
import { visualizer } from "file:///E:/Neshakhor%20Programmer/Programming%20Light/BenchMerk-proj_01/Client/node_modules/rollup-plugin-visualizer/dist/plugin/index.js";
import viteCompression from "file:///E:/Neshakhor%20Programmer/Programming%20Light/BenchMerk-proj_01/Client/node_modules/vite-plugin-compression/dist/index.mjs";
import { ViteImageOptimizer } from "file:///E:/Neshakhor%20Programmer/Programming%20Light/BenchMerk-proj_01/Client/node_modules/vite-plugin-image-optimizer/dist/index.mjs";
import { webfontDownload } from "file:///E:/Neshakhor%20Programmer/Programming%20Light/BenchMerk-proj_01/Client/node_modules/vite-plugin-webfont-dl/dist/index.mjs";
import { VitePWA } from "file:///E:/Neshakhor%20Programmer/Programming%20Light/BenchMerk-proj_01/Client/node_modules/vite-plugin-pwa/dist/index.js";
var __vite_injected_original_dirname = "E:\\Neshakhor Programmer\\Programming Light\\BenchMerk-proj_01\\Client";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    ViteImageOptimizer({
      png: {
        quality: [0.6, 0.8]
      },
      jpeg: {
        quality: 75
      },
      svg: { quality: 90 }
    }),
    webfontDownload([
      "https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&display=swap"
    ]),
    visualizer({
      open: true,
      // Automatically open the report in the browser
      filename: "temp/bundle-analysis.html",
      // Specify the output file path
      template: "treemap"
      // Choose visualization type
    }),
    viteCompression({
      algorithm: "gzip",
      ext: ".gz",
      deleteOriginFile: false,
      threshold: 10240,
      compressionOptions: { level: 9 }
    }),
    VitePWA({
      registerType: "autoUpdate",
      manifest: {
        name: "BCONSBD DASHBOARD",
        short_name: "BCONSBD",
        description: {
          "en": "BCONSBD Dashboard Application",
          "bn": "BCONSBD \u09A1\u09CD\u09AF\u09BE\u09B6\u09AC\u09CB\u09B0\u09CD\u09A1 \u0985\u09CD\u09AF\u09BE\u09AA\u09CD\u09B2\u09BF\u0995\u09C7\u09B6\u09A8"
        },
        theme_color: "#ffffff",
        background_color: "#ffffff",
        display: "standalone",
        display_override: ["fullscreen", "standalone", "minimal-ui"],
        orientation: "portrait",
        icons: [
          {
            src: "logo-2.webp",
            sizes: "192x192",
            type: "image/webp"
          },
          {
            src: "logo-2.webp",
            sizes: "512x512",
            type: "image/webp"
          }
        ],
        categories: "Company Management Software",
        shortcuts: [
          {
            name: {
              "en": "Open Dashboard",
              "bn": "\u09A1\u09CD\u09AF\u09BE\u09B6\u09AC\u09CB\u09B0\u09CD\u09A1 \u0996\u09C1\u09B2\u09C1\u09A8"
            },
            short_name: {
              "en": "Dashboard",
              "bn": "\u09A1\u09CD\u09AF\u09BE\u09B6\u09AC\u09CB\u09B0\u09CD\u09A1"
            },
            description: {
              "en": "Go to dashboard",
              "bn": "\u09A1\u09CD\u09AF\u09BE\u09B6\u09AC\u09CB\u09B0\u09CD\u09A1\u09C7 \u09AF\u09BE\u09A8"
            },
            url: "/dashboard",
            icons: [{ "src": "logo-2.webp", "sizes": "192x192" }]
          }
        ],
        start_url: "/dashboard",
        scope: "/",
        lang: "en-US",
        // Default language
        dir: "ltr",
        // Left-to-right text direction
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
        globPatterns: ["**/*.{js,css,html,png,jpg,svg,webp,json}"],
        runtimeCaching: [
          {
            urlPattern: new RegExp(`^https://banchmark.vercel.app/api/v1/`),
            handler: "NetworkFirst",
            options: {
              cacheName: "api-cache-v1",
              // Versioned cache name
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60 * 60 * 24
                // Cache for 24 hours
              },
              networkTimeoutSeconds: 5
              // Give network a little time before falling back
            }
          },
          // Example for caching images with a cache-first strategy
          {
            urlPattern: new RegExp(".*\\.(?:png|jpg|jpeg|svg|webp)$"),
            handler: "CacheFirst",
            options: {
              cacheName: "image-cache",
              expiration: {
                maxEntries: 100,
                maxAgeSeconds: 30 * 24 * 60 * 60
                // Cache for 30 days
              }
            }
          }
        ]
      }
    })
  ],
  resolve: {
    alias: {
      "@": path.resolve(__vite_injected_original_dirname, "./src")
    }
  },
  base: "",
  build: {
    outDir: "dist",
    // Output directory for the production build
    sourcemap: false,
    chunkSizeWarningLimit: 500,
    // Increase warning limit to 1000 kB
    rollupOptions: {
      input: {
        main: path.resolve(__vite_injected_original_dirname, "index.html")
        // Entry point for your application
      },
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (id.includes("react")) return "react-vendor";
            if (id.includes("@radix-ui")) return "radix-vendor";
            if (id.includes("chart.js") || id.includes("react-chartjs-2")) return "chart-libs";
            if (id.includes("swiper")) return "swiper";
            if (id.includes("redux") || id.includes("@reduxjs/toolkit")) return "redux";
            if (id.includes("lottie")) return "lottie";
            if (id.includes("crypto-js")) return "crypto-js";
            if (id.includes("dropbox")) return "dropbox";
            if (id.includes("lucide-react")) return "lucide-icons";
          }
        }
      }
    }
  },
  server: {
    proxy: {
      "/api/imgbb": {
        target: "https://api.imgbb.com/1/upload",
        changeOrigin: true,
        rewrite: (path2) => path2.replace(/^\/api\/imgbb/, "")
      },
      "/api": {
        target: "https://benchmerk.up.railway.app/api/v1/",
        // Your backend server
        changeOrigin: true,
        secure: false,
        // For development purposes, otherwise can be `true`
        rewrite: (path2) => path2.replace(/^\/api/, "")
        // Optionally remove the `/api` prefix
      }
    }
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcuanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJFOlxcXFxOZXNoYWtob3IgUHJvZ3JhbW1lclxcXFxQcm9ncmFtbWluZyBMaWdodFxcXFxCZW5jaE1lcmstcHJval8wMVxcXFxDbGllbnRcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIkU6XFxcXE5lc2hha2hvciBQcm9ncmFtbWVyXFxcXFByb2dyYW1taW5nIExpZ2h0XFxcXEJlbmNoTWVyay1wcm9qXzAxXFxcXENsaWVudFxcXFx2aXRlLmNvbmZpZy5qc1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vRTovTmVzaGFraG9yJTIwUHJvZ3JhbW1lci9Qcm9ncmFtbWluZyUyMExpZ2h0L0JlbmNoTWVyay1wcm9qXzAxL0NsaWVudC92aXRlLmNvbmZpZy5qc1wiO2ltcG9ydCBwYXRoIGZyb20gJ3BhdGgnO1xyXG5pbXBvcnQgcmVhY3QgZnJvbSAnQHZpdGVqcy9wbHVnaW4tcmVhY3QnO1xyXG5pbXBvcnQgeyBkZWZpbmVDb25maWcgfSBmcm9tICd2aXRlJztcclxuaW1wb3J0IHsgdmlzdWFsaXplciB9IGZyb20gJ3JvbGx1cC1wbHVnaW4tdmlzdWFsaXplcic7XHJcbmltcG9ydCB2aXRlQ29tcHJlc3Npb24gZnJvbSAndml0ZS1wbHVnaW4tY29tcHJlc3Npb24nO1xyXG5pbXBvcnQgeyBWaXRlSW1hZ2VPcHRpbWl6ZXIgfSBmcm9tICd2aXRlLXBsdWdpbi1pbWFnZS1vcHRpbWl6ZXInO1xyXG5pbXBvcnQgeyB3ZWJmb250RG93bmxvYWQgfSBmcm9tICd2aXRlLXBsdWdpbi13ZWJmb250LWRsJztcclxuaW1wb3J0IHsgVml0ZVBXQSB9IGZyb20gJ3ZpdGUtcGx1Z2luLXB3YSc7XHJcblxyXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoe1xyXG4gIHBsdWdpbnM6IFtcclxuICAgIHJlYWN0KCksXHJcbiAgICBWaXRlSW1hZ2VPcHRpbWl6ZXIoe1xyXG4gICAgICBwbmc6IHtcclxuICAgICAgICBxdWFsaXR5OiBbMC42LCAwLjhdLFxyXG4gICAgICB9LFxyXG4gICAgICBqcGVnOiB7XHJcbiAgICAgICAgcXVhbGl0eTogNzUsXHJcbiAgICAgIH0sXHJcbiAgICAgIHN2ZzogeyBxdWFsaXR5OiA5MCB9LFxyXG4gICAgfSksXHJcbiAgICB3ZWJmb250RG93bmxvYWQoW1xyXG4gICAgICAnaHR0cHM6Ly9mb250cy5nb29nbGVhcGlzLmNvbS9jc3MyP2ZhbWlseT1Qb3BwaW5zOndnaHRANDAwOzcwMCZkaXNwbGF5PXN3YXAnLFxyXG4gICAgXSksXHJcbiAgICB2aXN1YWxpemVyKHtcclxuICAgICAgb3BlbjogdHJ1ZSwgLy8gQXV0b21hdGljYWxseSBvcGVuIHRoZSByZXBvcnQgaW4gdGhlIGJyb3dzZXJcclxuICAgICAgZmlsZW5hbWU6ICd0ZW1wL2J1bmRsZS1hbmFseXNpcy5odG1sJywgLy8gU3BlY2lmeSB0aGUgb3V0cHV0IGZpbGUgcGF0aFxyXG4gICAgICB0ZW1wbGF0ZTogJ3RyZWVtYXAnLCAvLyBDaG9vc2UgdmlzdWFsaXphdGlvbiB0eXBlXHJcbiAgICB9KSxcclxuICAgIHZpdGVDb21wcmVzc2lvbih7XHJcbiAgICAgIGFsZ29yaXRobTogJ2d6aXAnLFxyXG4gICAgICBleHQ6ICcuZ3onLFxyXG4gICAgICBkZWxldGVPcmlnaW5GaWxlOiBmYWxzZSxcclxuICAgICAgdGhyZXNob2xkOiAxMDI0MCxcclxuICAgICAgY29tcHJlc3Npb25PcHRpb25zOiB7IGxldmVsOiA5IH0sXHJcbiAgICB9KSxcclxuICAgIFZpdGVQV0Eoe1xyXG4gICAgICByZWdpc3RlclR5cGU6ICdhdXRvVXBkYXRlJyxcclxuICAgICAgbWFuaWZlc3Q6IHtcclxuICAgICAgICBuYW1lOiAnQkNPTlNCRCBEQVNIQk9BUkQnLFxyXG4gICAgICAgIHNob3J0X25hbWU6ICdCQ09OU0JEJyxcclxuICAgICAgICBkZXNjcmlwdGlvbjoge1xyXG4gICAgICAgICAgXCJlblwiOiBcIkJDT05TQkQgRGFzaGJvYXJkIEFwcGxpY2F0aW9uXCIsXHJcbiAgICAgICAgICBcImJuXCI6IFwiQkNPTlNCRCBcdTA5QTFcdTA5Q0RcdTA5QUZcdTA5QkVcdTA5QjZcdTA5QUNcdTA5Q0JcdTA5QjBcdTA5Q0RcdTA5QTEgXHUwOTg1XHUwOUNEXHUwOUFGXHUwOUJFXHUwOUFBXHUwOUNEXHUwOUIyXHUwOUJGXHUwOTk1XHUwOUM3XHUwOUI2XHUwOUE4XCJcclxuICAgICAgICB9LFxyXG4gICAgICAgIHRoZW1lX2NvbG9yOiAnI2ZmZmZmZicsXHJcbiAgICAgICAgYmFja2dyb3VuZF9jb2xvcjogJyNmZmZmZmYnLFxyXG4gICAgICAgIGRpc3BsYXk6ICdzdGFuZGFsb25lJyxcclxuICAgICAgICBkaXNwbGF5X292ZXJyaWRlOiBbJ2Z1bGxzY3JlZW4nLCAnc3RhbmRhbG9uZScsICdtaW5pbWFsLXVpJ10sXHJcbiAgICAgICAgb3JpZW50YXRpb246ICdwb3J0cmFpdCcsXHJcbiAgICAgICAgaWNvbnM6IFtcclxuICAgICAgICAgIHtcclxuICAgICAgICAgICAgc3JjOiAnbG9nby0yLndlYnAnLFxyXG4gICAgICAgICAgICBzaXplczogJzE5MngxOTInLFxyXG4gICAgICAgICAgICB0eXBlOiAnaW1hZ2Uvd2VicCcsXHJcbiAgICAgICAgICB9LFxyXG4gICAgICAgICAge1xyXG4gICAgICAgICAgICBzcmM6ICdsb2dvLTIud2VicCcsXHJcbiAgICAgICAgICAgIHNpemVzOiAnNTEyeDUxMicsXHJcbiAgICAgICAgICAgIHR5cGU6ICdpbWFnZS93ZWJwJyxcclxuICAgICAgICAgIH1cclxuICAgICAgICBdLFxyXG4gICAgICAgIGNhdGVnb3JpZXM6ICdDb21wYW55IE1hbmFnZW1lbnQgU29mdHdhcmUnLFxyXG5cclxuICAgICAgICBzaG9ydGN1dHM6IFtcclxuICAgICAgICAgIHtcclxuICAgICAgICAgICAgbmFtZToge1xyXG4gICAgICAgICAgICAgIFwiZW5cIjogXCJPcGVuIERhc2hib2FyZFwiLFxyXG4gICAgICAgICAgICAgIFwiYm5cIjogXCJcdTA5QTFcdTA5Q0RcdTA5QUZcdTA5QkVcdTA5QjZcdTA5QUNcdTA5Q0JcdTA5QjBcdTA5Q0RcdTA5QTEgXHUwOTk2XHUwOUMxXHUwOUIyXHUwOUMxXHUwOUE4XCJcclxuICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgc2hvcnRfbmFtZToge1xyXG4gICAgICAgICAgICAgIFwiZW5cIjogXCJEYXNoYm9hcmRcIixcclxuICAgICAgICAgICAgICBcImJuXCI6IFwiXHUwOUExXHUwOUNEXHUwOUFGXHUwOUJFXHUwOUI2XHUwOUFDXHUwOUNCXHUwOUIwXHUwOUNEXHUwOUExXCJcclxuICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgZGVzY3JpcHRpb246IHtcclxuICAgICAgICAgICAgICBcImVuXCI6IFwiR28gdG8gZGFzaGJvYXJkXCIsXHJcbiAgICAgICAgICAgICAgXCJiblwiOiBcIlx1MDlBMVx1MDlDRFx1MDlBRlx1MDlCRVx1MDlCNlx1MDlBQ1x1MDlDQlx1MDlCMFx1MDlDRFx1MDlBMVx1MDlDNyBcdTA5QUZcdTA5QkVcdTA5QThcIlxyXG4gICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICB1cmw6IFwiL2Rhc2hib2FyZFwiLFxyXG4gICAgICAgICAgICBpY29uczogW3sgXCJzcmNcIjogXCJsb2dvLTIud2VicFwiLCBcInNpemVzXCI6IFwiMTkyeDE5MlwiIH1dXHJcbiAgICAgICAgICB9LFxyXG4gICAgICAgIF0sXHJcbiAgICAgICAgc3RhcnRfdXJsOiAnL2Rhc2hib2FyZCcsXHJcbiAgICAgICAgc2NvcGU6ICcvJyxcclxuICAgICAgICBsYW5nOiAnZW4tVVMnLCAgLy8gRGVmYXVsdCBsYW5ndWFnZVxyXG4gICAgICAgIGRpcjogJ2x0cicsICAgICAvLyBMZWZ0LXRvLXJpZ2h0IHRleHQgZGlyZWN0aW9uXHJcbiAgICAgICAgcHJlZmVyX3JlbGF0ZWRfYXBwbGljYXRpb25zOiB0cnVlLFxyXG4gICAgICAgIHJlbGF0ZWRfYXBwbGljYXRpb25zOiBbXHJcbiAgICAgICAgICB7XHJcbiAgICAgICAgICAgIHBsYXRmb3JtOiBcInBsYXlcIixcclxuICAgICAgICAgICAgdXJsOiBcImh0dHBzOi8vcGxheS5nb29nbGUuY29tL3N0b3JlL2FwcHMvZGV0YWlscz9pZD1jb20uYmNvbnNiZC5kYXNoYm9hcmRcIixcclxuICAgICAgICAgICAgaWQ6IFwiY29tLmJjb25zYmQuZGFzaGJvYXJkXCJcclxuICAgICAgICAgIH1cclxuICAgICAgICBdXHJcbiAgICAgIH0sXHJcbiAgICAgIHdvcmtib3g6IHtcclxuICAgICAgICBnbG9iUGF0dGVybnM6IFsnKiovKi57anMsY3NzLGh0bWwscG5nLGpwZyxzdmcsd2VicCxqc29ufSddLFxyXG4gICAgICAgIHJ1bnRpbWVDYWNoaW5nOiBbXHJcbiAgICAgICAgICB7XHJcbiAgICAgICAgICAgIHVybFBhdHRlcm46IG5ldyBSZWdFeHAoYF5odHRwczovL2JhbmNobWFyay52ZXJjZWwuYXBwL2FwaS92MS9gKSxcclxuICAgICAgICAgICAgaGFuZGxlcjogJ05ldHdvcmtGaXJzdCcsXHJcbiAgICAgICAgICAgIG9wdGlvbnM6IHtcclxuICAgICAgICAgICAgICBjYWNoZU5hbWU6ICdhcGktY2FjaGUtdjEnLCAvLyBWZXJzaW9uZWQgY2FjaGUgbmFtZVxyXG4gICAgICAgICAgICAgIGV4cGlyYXRpb246IHtcclxuICAgICAgICAgICAgICAgIG1heEVudHJpZXM6IDUwLFxyXG4gICAgICAgICAgICAgICAgbWF4QWdlU2Vjb25kczogNjAgKiA2MCAqIDI0LCAvLyBDYWNoZSBmb3IgMjQgaG91cnNcclxuICAgICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICAgIG5ldHdvcmtUaW1lb3V0U2Vjb25kczogNSwgLy8gR2l2ZSBuZXR3b3JrIGEgbGl0dGxlIHRpbWUgYmVmb3JlIGZhbGxpbmcgYmFja1xyXG4gICAgICAgICAgICB9LFxyXG4gICAgICAgICAgfSxcclxuICAgICAgICAgIC8vIEV4YW1wbGUgZm9yIGNhY2hpbmcgaW1hZ2VzIHdpdGggYSBjYWNoZS1maXJzdCBzdHJhdGVneVxyXG4gICAgICAgICAge1xyXG4gICAgICAgICAgICB1cmxQYXR0ZXJuOiBuZXcgUmVnRXhwKCcuKlxcXFwuKD86cG5nfGpwZ3xqcGVnfHN2Z3x3ZWJwKSQnKSxcclxuICAgICAgICAgICAgaGFuZGxlcjogJ0NhY2hlRmlyc3QnLFxyXG4gICAgICAgICAgICBvcHRpb25zOiB7XHJcbiAgICAgICAgICAgICAgY2FjaGVOYW1lOiAnaW1hZ2UtY2FjaGUnLFxyXG4gICAgICAgICAgICAgIGV4cGlyYXRpb246IHtcclxuICAgICAgICAgICAgICAgIG1heEVudHJpZXM6IDEwMCxcclxuICAgICAgICAgICAgICAgIG1heEFnZVNlY29uZHM6IDMwICogMjQgKiA2MCAqIDYwLCAvLyBDYWNoZSBmb3IgMzAgZGF5c1xyXG4gICAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICB9LFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICB9KVxyXG5cclxuICBdLFxyXG5cclxuICByZXNvbHZlOiB7XHJcbiAgICBhbGlhczoge1xyXG4gICAgICAnQCc6IHBhdGgucmVzb2x2ZShfX2Rpcm5hbWUsICcuL3NyYycpLFxyXG4gICAgfSxcclxuICB9LFxyXG4gIGJhc2U6ICcnLFxyXG4gIGJ1aWxkOiB7XHJcbiAgICBvdXREaXI6ICdkaXN0JywgLy8gT3V0cHV0IGRpcmVjdG9yeSBmb3IgdGhlIHByb2R1Y3Rpb24gYnVpbGRcclxuICAgIHNvdXJjZW1hcDogZmFsc2UsXHJcbiAgICBjaHVua1NpemVXYXJuaW5nTGltaXQ6IDUwMCwvLyBJbmNyZWFzZSB3YXJuaW5nIGxpbWl0IHRvIDEwMDAga0JcclxuICAgIHJvbGx1cE9wdGlvbnM6IHtcclxuICAgICAgaW5wdXQ6IHtcclxuICAgICAgICBtYWluOiBwYXRoLnJlc29sdmUoX19kaXJuYW1lLCAnaW5kZXguaHRtbCcpLCAvLyBFbnRyeSBwb2ludCBmb3IgeW91ciBhcHBsaWNhdGlvblxyXG4gICAgICB9LFxyXG4gICAgICBvdXRwdXQ6IHtcclxuICAgICAgICBtYW51YWxDaHVua3MoaWQpIHtcclxuICAgICAgICAgIGlmIChpZC5pbmNsdWRlcygnbm9kZV9tb2R1bGVzJykpIHtcclxuICAgICAgICAgICAgaWYgKGlkLmluY2x1ZGVzKCdyZWFjdCcpKSByZXR1cm4gJ3JlYWN0LXZlbmRvcic7XHJcbiAgICAgICAgICAgIGlmIChpZC5pbmNsdWRlcygnQHJhZGl4LXVpJykpIHJldHVybiAncmFkaXgtdmVuZG9yJztcclxuICAgICAgICAgICAgaWYgKGlkLmluY2x1ZGVzKCdjaGFydC5qcycpIHx8IGlkLmluY2x1ZGVzKCdyZWFjdC1jaGFydGpzLTInKSkgcmV0dXJuICdjaGFydC1saWJzJztcclxuICAgICAgICAgICAgaWYgKGlkLmluY2x1ZGVzKCdzd2lwZXInKSkgcmV0dXJuICdzd2lwZXInO1xyXG4gICAgICAgICAgICBpZiAoaWQuaW5jbHVkZXMoJ3JlZHV4JykgfHwgaWQuaW5jbHVkZXMoJ0ByZWR1eGpzL3Rvb2xraXQnKSkgcmV0dXJuICdyZWR1eCc7XHJcbiAgICAgICAgICAgIGlmIChpZC5pbmNsdWRlcygnbG90dGllJykpIHJldHVybiAnbG90dGllJztcclxuICAgICAgICAgICAgaWYgKGlkLmluY2x1ZGVzKCdjcnlwdG8tanMnKSkgcmV0dXJuICdjcnlwdG8tanMnO1xyXG4gICAgICAgICAgICBpZiAoaWQuaW5jbHVkZXMoJ2Ryb3Bib3gnKSkgcmV0dXJuICdkcm9wYm94JztcclxuICAgICAgICAgICAgaWYgKGlkLmluY2x1ZGVzKCdsdWNpZGUtcmVhY3QnKSkgcmV0dXJuICdsdWNpZGUtaWNvbnMnO1xyXG5cclxuICAgICAgICAgIH1cclxuICAgICAgICB9XHJcblxyXG4gICAgICB9LFxyXG5cclxuICAgIH0sXHJcbiAgfSxcclxuICBzZXJ2ZXI6IHtcclxuICAgIHByb3h5OiB7XHJcbiAgICAgICcvYXBpL2ltZ2JiJzoge1xyXG4gICAgICAgIHRhcmdldDogJ2h0dHBzOi8vYXBpLmltZ2JiLmNvbS8xL3VwbG9hZCcsXHJcbiAgICAgICAgY2hhbmdlT3JpZ2luOiB0cnVlLFxyXG4gICAgICAgIHJld3JpdGU6IChwYXRoKSA9PiBwYXRoLnJlcGxhY2UoL15cXC9hcGlcXC9pbWdiYi8sICcnKSxcclxuICAgICAgfSxcclxuICAgICAgJy9hcGknOiB7XHJcbiAgICAgICAgdGFyZ2V0OiAnaHR0cHM6Ly9iZW5jaG1lcmsudXAucmFpbHdheS5hcHAvYXBpL3YxLycsIC8vIFlvdXIgYmFja2VuZCBzZXJ2ZXJcclxuICAgICAgICBjaGFuZ2VPcmlnaW46IHRydWUsXHJcbiAgICAgICAgc2VjdXJlOiBmYWxzZSwgLy8gRm9yIGRldmVsb3BtZW50IHB1cnBvc2VzLCBvdGhlcndpc2UgY2FuIGJlIGB0cnVlYFxyXG4gICAgICAgIHJld3JpdGU6IChwYXRoKSA9PiBwYXRoLnJlcGxhY2UoL15cXC9hcGkvLCAnJykgLy8gT3B0aW9uYWxseSByZW1vdmUgdGhlIGAvYXBpYCBwcmVmaXhcclxuICAgICAgfVxyXG4gICAgfSxcclxuICB9XHJcbn0pO1xyXG4iXSwKICAibWFwcGluZ3MiOiAiO0FBQXNZLE9BQU8sVUFBVTtBQUN2WixPQUFPLFdBQVc7QUFDbEIsU0FBUyxvQkFBb0I7QUFDN0IsU0FBUyxrQkFBa0I7QUFDM0IsT0FBTyxxQkFBcUI7QUFDNUIsU0FBUywwQkFBMEI7QUFDbkMsU0FBUyx1QkFBdUI7QUFDaEMsU0FBUyxlQUFlO0FBUHhCLElBQU0sbUNBQW1DO0FBU3pDLElBQU8sc0JBQVEsYUFBYTtBQUFBLEVBQzFCLFNBQVM7QUFBQSxJQUNQLE1BQU07QUFBQSxJQUNOLG1CQUFtQjtBQUFBLE1BQ2pCLEtBQUs7QUFBQSxRQUNILFNBQVMsQ0FBQyxLQUFLLEdBQUc7QUFBQSxNQUNwQjtBQUFBLE1BQ0Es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
