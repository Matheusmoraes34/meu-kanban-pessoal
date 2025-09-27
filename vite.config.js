import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  // ADICIONE ESTA LINHA:
  base: '/meu-kanban-pessoal/' // IMPORTANTE: O nome exato do seu repositório!
})