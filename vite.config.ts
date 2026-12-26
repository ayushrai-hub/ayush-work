/**
 * Vite and Vitest configuration for the dev server, client build, SSR build, and tests.
 *
 * Registers the React plugin and agentSurfacesPlugin, which in dev/preview stands in for the hosts
 * (`/api/*`, `/api/mcp`, Markdown twins and negotiation, llms.txt, OpenAPI, `.well-known` files) and
 * at build time emits those static files plus AGENTS.md and SKILL.md as assets. The config is a
 * function of `isSsrBuild`: manualChunks applies only to the client build, and react-helmet-async
 * is bundled into the SSR output (`ssr.noExternal`).
 *
 * Options worth knowing:
 * - optimizeDeps.exclude: lucide-react is not pre-bundled by the dev server.
 * - manualChunks (client only): react-router-dom, react/react-dom, and
 *   lucide-react + react-helmet-async go into named chunks.
 * - css.postcss: Tailwind (tailwind.config.js), then Autoprefixer, over src/index.css. There is no
 *   separate postcss.config.js.
 * - sourcemap is off; terser drops console and debugger statements from production bundles.
 * - Vitest: jsdom, global test API, setup in src/setupTests.ts, e2e excluded, v8 coverage with
 *   minimum thresholds that `npm run test:coverage` (and CI) fails below.
 *
 * Connects to:
 * - package.json scripts `dev`, `build` (client and `--ssr src/entry-server.tsx` builds), `preview`, `test`.
 * - src/lib/agent/vitePlugin.ts (agentSurfacesPlugin).
 */
/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';
import { agentSurfacesPlugin } from './src/lib/agent/vitePlugin';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), agentSurfacesPlugin()],
  css: {
    postcss: { plugins: [tailwindcss(), autoprefixer()] },
  },
  ssr: { noExternal: ['react-helmet-async'] },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },

  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.ts'],
    exclude: [
      'e2e/**/*.ts',
      'node_modules/**',
    ],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html', 'lcov'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/**/*.d.ts', 'src/__tests__/**', 'src/setupTests.ts', 'src/main.tsx', 'e2e/**'],
      // About 1.5 points under measured totals after agent-auth + AI Engineering experience pages.
      thresholds: { lines: 95, statements: 95, branches: 85, functions: 90 },
    },
  },
  build: {
    rollupOptions: {
      output: isSsrBuild ? {} : {
        manualChunks(id) {
          if (id.includes('node_modules/@xyflow')) return 'flow-vendor';
          if (id.includes('node_modules/react-router')) return 'router';
          if (id.includes('node_modules/react-dom') || id.includes('node_modules/react/') || id.includes('node_modules/scheduler')) {
            return 'react-vendor';
          }
          if (id.includes('node_modules/lucide-react') || id.includes('node_modules/react-helmet-async')) {
            return 'ui';
          }
          if (id.includes('/src/content/universes/')) return 'content-universes';
          if (id.includes('/src/content/rl-env/')) return 'content-rl-env';
          if (id.includes('/src/content/domains/')) return 'content-domains';
          if (id.includes('/src/content/pow/')) return 'content-pow';
          return undefined;
        },
      },
    },
    sourcemap: false,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
      mangle: true,
    },
    cssCodeSplit: true,
    reportCompressedSize: true,
    // Raised from Vite's 500 kB default.
    chunkSizeWarningLimit: 600,
  },
}));
