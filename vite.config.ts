import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { imagetools } from 'vite-imagetools'

export default defineConfig({
  // imagetools 在构建期缩放图片并转成 WebP，写法见 content.ts 里 import 后面的查询串
  plugins: [vue(), tailwindcss(), imagetools()],
  base: '/',
})
