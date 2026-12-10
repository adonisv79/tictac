import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  bases: ['/'],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: false,
    fs: {
      allow: ['/', '/src'],
      deny: ['.git', 'node_modules']
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          utils: ['./src/utils/*.js'],
          ai: ['./src/ai/*.jsx'],
          board: ['./src/board/*.jsx']
        }
      }
    }
  },
  optimizeDeps: {
    exclude: ['@chakra-ui/react']
  },
  publicDir: '../public'
})
