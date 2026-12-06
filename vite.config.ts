// 开发、构建和组件测试共用配置；仅监听本机，避免暴露开发服务。
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { host: '127.0.0.1', port: 5173, strictPort: true },
  preview: { host: '127.0.0.1', port: 4173, strictPort: true },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    // JSDOM 不做真实响应式布局；这里验证行为，布局另外用浏览器检查。
    css: false,
    restoreMocks: true,
  },
});
