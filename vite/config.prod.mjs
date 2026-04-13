import { defineConfig } from 'vite';
import terser from '@rollup/plugin-terser';
export default defineConfig({
  base: './',
  logLevel: 'warn',
  build: {
    chunkSizeWarningLimit: 3000,
    rollupOptions: {
      plugins: [terser({
        compress: { passes: 2 },
        mangle: true,
        format: { comments: false }
      })],
      output: {
        manualChunks: {
          phaser: ['phaser']
        }
      }
    }
  }
});
