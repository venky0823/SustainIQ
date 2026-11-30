import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// Set `base` to '/<repo-name>/' for GitHub Pages (automatically set in GitHub Actions),
// or '/' for Vercel, Netlify, and local development.
export default defineConfig({
  base:
    process.env.VITE_BASE_PATH ||
    (process.env.GITHUB_ACTIONS ? '/SustainIQ/' : '/'),
  plugins: [react(), tailwindcss()],
})
