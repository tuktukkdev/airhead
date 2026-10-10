import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// базовый конфиг для Vue
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173, // можно поменять на 3000 если хочешь
  },
  resolve: {
    alias: {
      '@': '/src', // удобный алиас для импорта
    },
  },
})
