import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: [
    'src/index.ts',
    'src/react.tsx',
    'src/runtime.ts',
    'src/schema.ts',
    'src/compile.ts',
    'src/contrast.ts',
    'src/metadata.ts',
  ],
  clean: true,
  dts: true,
  format: 'esm',
  deps: {
    neverBundle: ['react', 'react/jsx-runtime'],
  },
})
