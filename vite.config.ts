import { cloudflare } from '@cloudflare/vite-plugin';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite-plus';

const isTest = Boolean(process.env.VITEST);

export default defineConfig({
  plugins: isTest
    ? []
    : [
        cloudflare({
          viteEnvironment: {
            name: 'ssr',
          },
        }),
        tanstackStart({
          prerender: {
            enabled: true,
            autoSubfolderIndex: true,
            autoStaticPathsDiscovery: true,
            crawlLinks: true,
            failOnError: true,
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
