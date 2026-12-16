import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Relative asset paths work reliably on GitHub Pages project sites.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
