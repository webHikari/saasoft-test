import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  },
  plugins: [vue()],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: (content: string, filename: string) => {
          if (filename && filename.includes('/src/app/styles/variables.scss')) {
            return content;
          }
          return `@use "@/app/styles/variables.scss" as *;\n` + content;
        }
      }
    }
  }
})
