import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  root: 'src',
  build: {
    outDir: '../assets',
    emptyOutDir: false,
    rollupOptions: {
      input: {
        'theme': resolve(__dirname, 'src/assets/theme.ts'),
        'global': resolve(__dirname, 'src/assets/global.ts'),
        'product': resolve(__dirname, 'src/assets/product.ts'),
        'collection-filters': resolve(__dirname, 'src/assets/collection-filters.ts'),
        'slider': resolve(__dirname, 'src/assets/slider.ts'),
        'predictive-search': resolve(__dirname, 'src/assets/predictive-search.ts')
      },
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: '[name].js',
        assetFileNames: '[name].[ext]'
      }
    }
  },
  css: {
    postcss: './postcss.config.js'
  }
})
