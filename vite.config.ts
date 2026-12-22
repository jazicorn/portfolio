import { cloudflare } from '@cloudflare/vite-plugin';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite-plus';
import { SITE_CONTACT, SITE_META } from './src/config/site';
import { getPrerenderPages } from './src/lib/prerender';
import { assertContactBuildReady, shouldUseCloudflareRuntime } from './src/lib/viteRuntime';

const isTest = Boolean(process.env.VITEST);

// Default local `vp dev` runs on Vite's Node SSR server for fast startup;
// enable Cloudflare Workers runtime for production builds, preview/prerender runs, and opt-in `CF_DEV=1`.
export default defineConfig(({ command, isPreview, mode }) => {
  if (command === 'build') {
    const { VITE_TURNSTILE_SITE_KEY } = loadEnv(mode, process.cwd(), 'VITE_TURNSTILE_SITE_KEY');
    assertContactBuildReady(SITE_CONTACT, VITE_TURNSTILE_SITE_KEY);
  }

  const useCloudflare = shouldUseCloudflareRuntime({
    command,
    isPreview,
    cfDevFlag: process.env.CF_DEV,
  });

  return {
    build: {
      sourcemap: false,
    },
    plugins: isTest
      ? []
      : [
          ...(useCloudflare
            ? [
                cloudflare({
                  viteEnvironment: {
                    name: 'ssr',
                  },
                }),
              ]
            : []),
          tanstackStart({
            pages: getPrerenderPages(),
            prerender: {
              enabled: true,
              autoSubfolderIndex: true,
              // Discovery adds /work/ alongside /work. Crawled links enter the sitemap
              // before the prerender filter, so only use the explicit canonical pages.
              autoStaticPathsDiscovery: false,
              crawlLinks: false,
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
      ignorePatterns: ['dist/**', 'src/routeTree.gen.ts', '.codex/**', 'CHANGELOG.md'],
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
  };
});
