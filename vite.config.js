import { defineConfig } from 'vite'
export default defineConfig({
  base: './',
  resolve: {
    alias: {
      'three/examples/jsm/libs/fflate.module.js': 'fflate'
    }
  },
  worker: { format: 'es' },
  build: { target: 'es2022' },
  optimizeDeps: { exclude: ['three-slicer'] }
})
