import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Vite config - plain JavaScript, no TypeScript involved anywhere in this project.
// Tailwind CSS v4 ships as a first-party Vite plugin — no postcss.config.js
// or tailwind.config.js needed; all theme customization lives in src/index.css.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
