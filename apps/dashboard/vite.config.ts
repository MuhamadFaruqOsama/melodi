import tailwindcss from '@tailwindcss/vite'
import { devtools } from '@tanstack/devtools-vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import viteBundleAnalyzer from 'vite-bundle-analyzer'
import tsConfigPaths from 'vite-tsconfig-paths'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    tsConfigPaths(),
    tanstackRouter({
      target: 'react',
      autoCodeSplitting: true,
    }),
    devtools({
      removeDevtoolsOnBuild: true,
    }),
    react(),
    tailwindcss(),
    ...(mode !== 'production'
      ? [
          viteBundleAnalyzer({
            openAnalyzer: false,
          }),
        ]
      : []),
  ],
  build: {
    emptyOutDir: true,
  },
  esbuild: {
    legalComments: 'none',
  },
  output: {
    manualChunks: {
      vendors: ['react', 'react-dom'],
      wiyora: ['@wiyora/ui'],
    },
  },
}))
