import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// 部署到 <username>.github.io 时 base 设为 '/'
// 若部署到子仓库 <username>.github.io/<repo>/ 则改为 '/<repo>/'
export default defineConfig({
  plugins: [vue()],
  base: '/',
})