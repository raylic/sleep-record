import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/sleep-record/',
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    port: 5174,
  },
})
