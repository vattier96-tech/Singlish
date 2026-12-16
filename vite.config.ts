import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages publishes this project under /Singlish/
export default defineConfig({
  base: '/Singlish/',
  plugins: [react(), tailwindcss()],
})
