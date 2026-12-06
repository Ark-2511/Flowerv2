import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Ảnh bó hoa để trong thư mục "images" → web gọi bằng đường dẫn "/ten-file.png"
export default defineConfig({
  plugins: [react()],
  publicDir: 'images',
})
