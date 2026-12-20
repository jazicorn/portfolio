import type { CloudflareConfig } from '@cloudflare/vite-plugin';

const config: CloudflareConfig = {
  worker: {
    name: 'jazicorn-dev',
    compatibilityDate: '2026-12-18',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: '@tanstack/react-start/server-entry',
    observability: {
      enabled: true,
    },
    assets: {
      htmlHandling: 'auto-trailing-slash',
      notFoundHandling: 'none',
    },
    env: {
      EMAIL: {
        type: 'send-email',
        destinationAddress: 'jazicorndev@gmail.com',
      },
      TURNSTILE_HOSTNAMES: {
        type: 'text',
        value: 'jazicorn.dev',
      },
      CONTACT_FROM_EMAIL: {
        type: 'text',
        value: 'no-reply@jazicorn.dev',
      },
      CONTACT_TO_EMAIL: {
        type: 'text',
        value: 'jazicorndev@gmail.com',
      },
    },
  },
};

export default config;
