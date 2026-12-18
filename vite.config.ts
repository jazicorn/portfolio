import { cloudflare } from '@cloudflare/vite-plugin';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite-plus';
import { SITE_META } from './src/config/site';
import { getPrerenderPages } from './src/lib/prerender';

const isTest = Boolean(process.env.VITEST);

export default defineConfig({
  build: {
    sourcemap: false,
  },
  plugins: isTest
    ? []
    : [
        cloudflare({
          viteEnvironment: {
            name: 'ssr',
          },
        }),
        tanstackStart({
          pages: getPrerenderPages(),
          prerender: {
            enabled: true,
            autoSubfolderIndex: true,
            autoStaticPathsDiscovery: true,
            crawlLinks: true,
            failOnError: true,
          },
          sitemap: {
            enabled: true,
            host: SITE_META.origin,
            outputPath: 'sitemap.xml',
          },
        }),
        react(),
      ],
  fmt: {
    ignorePatterns: ['dist/**', 'src/routeTree.gen.ts', '.codex/**'],
    singleQuote: true,
    semi: true,
    sortPackageJson: true,
  },
  lint: {
    ignorePatterns: ['dist/**', 'src/routeTree.gen.ts', '.codex/**'],
    jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
    options: {
      typeAware: true,
      typeCheck: true,
    },
    rules: {
      'no-console': ['error', { allow: ['error'] }],
      'vite-plus/prefer-vite-plus-imports': 'error',
    },
  },
  test: {
    include: ['src/**/*.test.ts'],
    environment: 'node',
  },
});
