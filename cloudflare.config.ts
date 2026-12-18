import type { CloudflareConfig } from '@cloudflare/vite-plugin';

const config: CloudflareConfig = {
  worker: {
    name: 'jazicorn-dev',
    compatibilityDate: '2026-12-18',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: '@tanstack/react-start/server-entry',
  },
};

export default config;
