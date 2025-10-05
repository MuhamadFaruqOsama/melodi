import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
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
  resolve: {
    alias: [
      {
        find: '@wiyora/ui',
        replacement: path.resolve(__dirname, '../../packages/ui/src'),
      },
    ],
  },
}))
