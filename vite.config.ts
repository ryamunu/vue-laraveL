import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  base: mode === 'demo' ? '/vue-laraveL/' : '/',
  build: mode === 'demo' ? { outDir: 'docs', emptyOutDir: true } : undefined,
  plugins: [
    vue(),
    tailwindcss(),
    ...(mode === 'demo' ? [] : [vueDevTools()]),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
}))
