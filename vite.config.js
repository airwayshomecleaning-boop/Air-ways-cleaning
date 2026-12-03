import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    watch: {
      // WhatsApp Desktop often locks files mid-copy on Windows (EBUSY crashes Vite)
      ignored: ['**/WhatsApp Image*'],
    },
  },
})
