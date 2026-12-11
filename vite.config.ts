import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => ({
  base: mode === 'gh-pages' ? '/Gowsalya-Portfolio-/' : '/',
  plugins: [react(), tailwindcss()],
}))
