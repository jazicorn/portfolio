import type { CloudflareConfig } from '@cloudflare/vite-plugin';

const config: CloudflareConfig = {
  worker: {
    name: 'jazicorn-dev',
    compatibilityDate: '2026-12-18',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: '@tanstack/react-start/server-entry',
    assets: {
      htmlHandling: 'auto-trailing-slash',
      notFoundHandling: 'none',
    },
    env: {
      EMAIL: {
        type: 'send-email',
        destinationAddress: 'jazicorndev@gmail.com',
      },
    },
  },
};

export default config;
