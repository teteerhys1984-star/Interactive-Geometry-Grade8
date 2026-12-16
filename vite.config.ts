/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

/**
 * GitHub Pages project site base path.
 * The repository is served at https://<owner>.github.io/Interactive-Geometry-Grade8/
 * so every emitted asset URL must be prefixed with that path.
 *
 * Combined with HashRouter, this guarantees deep links work on Pages without
 * any server-side rewrite rules.
 */
export const GITHUB_PAGES_BASE = '/Interactive-Geometry-Grade8/';

export default defineConfig(({ mode }) => ({
  base: GITHUB_PAGES_BASE,
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      /**
       * Route screens: lazy chunks in the production build, eager modules under
       * Vitest (see `src/app/pages.ts` and `src/app/pages.eager.ts`). The suite
       * renders `<App />` and queries the DOM synchronously.
       */
      '@pages': fileURLToPath(
        new URL(
          mode === 'test' ? './src/app/pages.eager.ts' : './src/app/pages.ts',
          import.meta.url,
        ),
      ),
    },
  },
  server: {
    host: true,
    /**
     * Dev-server only — has no effect on the static production build that is
     * published to GitHub Pages. Allows the app to be previewed through a
     * remote sandbox/tunnel host in addition to localhost.
     */
    allowedHosts: ['localhost', '127.0.0.1', '.e2b.app'],
  },
  build: {
    outDir: 'dist',
    // Production maps are 5.5 MB of dead weight on a static site and expose the
    // entire authored content; ship without them. Run `SOURCEMAP=1 npm run build`
    // when a readable stack trace is actually needed.
    sourcemap: process.env.SOURCEMAP === '1',
    rollupOptions: {
      output: {
        /**
         * KaTeX is large and changes rarely; splitting it from app code keeps
         * the cacheable vendor chunks stable as lesson content grows.
         */
        manualChunks: (id: string) => {
          /**
           * The authored curriculum is the single biggest asset and changes on
           * a different rhythm from the app shell: separating it lets the
           * browser fetch both in parallel and keeps the shell cacheable.
           */
          if (id.includes('/src/content/units/') || id.includes('/src/content/schema'))
            return 'curriculum';
          if (id.includes('node_modules/katex')) return 'katex';
          if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) {
            return 'react';
          }
          return undefined;
        },
      },
    },
  },
  test: {
    globals: true,
    /**
     * The notebook tests render whole lessons and simulate dozens of clicks;
     * under coverage instrumentation they legitimately pass 5 s.
     */
    testTimeout: 20_000,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    css: false,
    /**
     * Measured floor, not a target: the suite currently sits at 92.6 %
     * statements / 80.8 % branches / 91.5 % functions / 94.7 % lines, and these
     * thresholds are a ratchet so a new module cannot land untested. Raise them
     * when the numbers rise; never lower them to make a red build green.
     */
    coverage: {
      provider: 'v8',
      reporter: ['text-summary'],
      include: ['src/**'],
      exclude: ['src/**/*.test.{ts,tsx}', 'src/**/*.spec.{ts,tsx}', 'src/test/**'],
      thresholds: { statements: 92, branches: 80, functions: 91, lines: 94 },
    },
  },
}));
