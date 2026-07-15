import { defineConfig } from 'tsdown'

export default defineConfig({
  clean: true,
  dts: true,
  entry: ['src/index.ts'],
  deps: {
    neverBundle: ['react', 'react-dom', '@base-ui/react', '@mahirocoko/theme'],
  },
  format: ['esm'],
  sourcemap: true,
})
