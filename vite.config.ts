import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { federation } from '@module-federation/vite';

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [
    react(),
    federation({
      name: 'product',
      filename: 'remoteEntry.js',

      exposes: {
        './Product': './src/ProductList.tsx',
      },

      dts: {
        generateTypes: {
          tsConfigPath: './tsconfig.app.json',
        },
      },

      shared: {
        react: { singleton: true },
        'react-dom': { singleton: true },
      },
    }),
  ],
  server: {
    port: 4003,
    strictPort: true,
    origin: 'http://localhost:4003',
  },
  build: {
    target: 'chrome89',
  },
})
