import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/Notes-Saver-App/',
  plugins: [
    tailwindcss(),
  ],
})