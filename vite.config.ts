import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Keep logos as separate cacheable files instead of base64 inside the JS bundle
  build: { assetsInlineLimit: 0 },
})
