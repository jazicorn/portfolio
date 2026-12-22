import type { CloudflareConfig } from '@cloudflare/vite-plugin';
import { CONTACT_INBOX, CONTACT_SENDER, SITE_CONTACT, SITE_HOSTNAME } from './src/config/site.ts';

const TRACE_SAMPLE_RATE = 0.05;

/** Only form deployments require a verified destination and a Worker-side secret. */
export function getContactBindings(contact: typeof SITE_CONTACT) {
  if (!contact.formEnabled) return undefined;

  return {
    EMAIL: { type: 'send-email', destinationAddress: CONTACT_INBOX },
    TURNSTILE_SECRET: { type: 'secret' },
    TURNSTILE_HOSTNAMES: { type: 'text', value: SITE_HOSTNAME },
    CONTACT_FROM_EMAIL: { type: 'text', value: CONTACT_SENDER },
    CONTACT_TO_EMAIL: { type: 'text', value: CONTACT_INBOX },
  } as const;
}

const config = {
  worker: {
    name: 'jazicorn-dev',
    compatibilityDate: '2026-12-18',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: '@tanstack/react-start/server-entry',
    observability: {
      enabled: true,
      redactQueryString: true,
      traces: { enabled: true, headSamplingRate: TRACE_SAMPLE_RATE },
    },
    assets: {
      // TanStack writes folder indexes, but canonical URLs omit the trailing slash.
      htmlHandling: 'drop-trailing-slash',
      notFoundHandling: 'none',
    },
    env: getContactBindings(SITE_CONTACT),
  },
} satisfies CloudflareConfig;

export default config;
