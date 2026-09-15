import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // A relative base makes this deploy cleanly to any GitHub Pages repository.
  base: './',
  plugins: [react(), tailwindcss()],
})
