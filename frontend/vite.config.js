import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// O proxy repassa /partidas para o Spring, na porta 8080.
// Para o navegador tudo vem do mesmo endereço, então não há bloqueio de CORS.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      '/partidas': 'http://localhost:8080',
    },
  },
})
