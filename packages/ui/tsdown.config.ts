import { defineConfig } from 'tsdown'

export default defineConfig({
  clean: true,
  dts: true,
  entry: ['src/index.ts'],
  deps: {
    neverBundle: [
      'react',
      'react-dom',
      '@base-ui/react',
      '@mahirocoko/theme',
      'class-variance-authority',
      'clsx',
      'lucide-react',
      'tailwind-merge',
    ],
  },
  format: ['esm'],
  sourcemap: true,
})
