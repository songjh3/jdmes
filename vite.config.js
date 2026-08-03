import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import Components from 'unplugin-vue-components/vite'
import { AntDesignVueResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  plugins: [
    vue(),
    // ant-design-vue 按需引入（v4 为 CSS-in-JS，无需引入组件样式）
    Components({
      resolvers: [AntDesignVueResolver({ importStyle: false })],
    }),
  ],
  optimizeDeps: {
    include: ['@ant-design/icons-vue'],
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  css: {
    preprocessorOptions: {
      less: {
        javascriptEnabled: true,
        modifyVars: {},
      },
    },
  },
  server: {
    port: 8000,
    host: '0.0.0.0',
  },
  build: {
    rollupOptions: {
      output: {
        // 拆分第三方依赖，减小主包体积、利于浏览器缓存
        manualChunks: {
          vue: ['vue', 'vue-router', 'pinia'],
          'antd-icons': ['@ant-design/icons-vue'],
          dayjs: ['dayjs'],
        },
      },
    },
  },
})