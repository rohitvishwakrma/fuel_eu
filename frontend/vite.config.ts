import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      // Proxy frontend API calls to the backend dev server (default port 5000).
      // Include the common API paths used by the app so requests like /routes
      // and /compliance are forwarded correctly during development.
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
      "/routes": {
        target: "http://localhost:5000",
        changeOrigin: true,
        rewrite: (path) => path,
      },
      "/compliance": {
        target: "http://localhost:5000",
        changeOrigin: true,
        rewrite: (path) => path,
      },
    },
  },
})
