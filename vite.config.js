import { defineConfig } from 'vite'

export default defineConfig({
  // omit
  root: 'src',
  build: {
    outDir: '../dist',
    emptyOutDir:true,
  },
  optimizeDeps: {
    include: ["lit"],
  },
})
