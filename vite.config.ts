import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages serves this repository under /POWER-TEST/
  base: '/POWER-TEST/',
  plugins: [react()],
})
