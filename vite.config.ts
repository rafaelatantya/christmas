import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base ensures static builds work cleanly on GitHub Pages
// whether deployed at username.github.io/repo-name/ or a custom root domain.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
