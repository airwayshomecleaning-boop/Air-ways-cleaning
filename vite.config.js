import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    watch: {
      // Avoid EBUSY crashes when copying/replacing image assets on Windows
      ignored: ['**/public/images/**', '**/WhatsApp Image*'],
    },
  },
})
