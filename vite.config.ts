import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Cloudflare quick tunnels use rotating *.trycloudflare.com hosts
    allowedHosts: true,
  },
  preview: {
    allowedHosts: true,
  },
})
