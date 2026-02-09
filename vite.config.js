import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // ✅ YOU MISSED THIS

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
