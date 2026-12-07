import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 4151,
    strictPort: true, // Optional: if true, Vite will exit if the port is already in use
    proxy: {
      "/events/*": "http://localhost:4000",
      "/r": "http://localhost:4000",
    },
  },
  define: {
    // Expose the port to your client-side code
    __APP_PORT__: 4151
  }
})
