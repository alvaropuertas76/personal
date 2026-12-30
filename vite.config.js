import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import { contentPolicy, privateConfig, sportSummary } from './scripts/vite-plugins.js'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Lee .env.local en tu ordenador y los "secrets" en GitHub Actions.
  // Solo las variables que empiezan por VITE_ llegan sin cifrar al navegador.
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      react(),
      contentPolicy(),
      privateConfig(env),
      sportSummary(resolve(__dirname, 'public/mi-vida-deportiva.html')),
    ],
    base: '/',
    build: {
      rollupOptions: {
        input: {
          main: resolve(__dirname, 'index.html'),
          404: resolve(__dirname, 'public/404.html'),
        },
      },
    },
  }
})
