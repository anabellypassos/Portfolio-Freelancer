import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

const page = (p) => fileURLToPath(new URL(p, import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Uma página HTML por idioma, cada uma com título, descrição e dados próprios para o Google
    rollupOptions: {
      input: {
        main: page('./index.html'),
        en: page('./en/index.html'),
        es: page('./es/index.html'),
      },
    },
  },
})
