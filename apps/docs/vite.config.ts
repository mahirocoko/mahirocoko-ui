import { reactRouter } from '@react-router/dev/vite'
import mdx from 'fumadocs-mdx/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [mdx(), reactRouter()],
  resolve: {
    tsconfigPaths: true,
  },
})
