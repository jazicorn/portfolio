import type { ConfigEnv } from 'vite-plus';
import type { SITE_CONTACT } from '../config/site';

export interface CloudflareRuntimeOptions {
  readonly command: ConfigEnv['command'];
  readonly isPreview?: ConfigEnv['isPreview'];
  readonly cfDevFlag?: string;
}

const CF_DEV_ENABLED_VALUE = '1';

/** A production form without a public key cannot collect the token the Worker requires. */
export function assertContactBuildReady(contact: typeof SITE_CONTACT, siteKey?: string): void {
  if (contact.formEnabled && !siteKey?.trim()) {
    throw new Error('Form mode requires VITE_TURNSTILE_SITE_KEY at build time.');
  }
}

/**
 * Determines whether the Cloudflare Workers Vite plugin should be active.
 * Default local `vp dev` runs on Node SSR for fast startup, while builds,
 * preview/prerender servers, and opt-in `CF_DEV=1` run inside Workers.
 */
export function shouldUseCloudflareRuntime({
  command,
  isPreview,
  cfDevFlag,
}: CloudflareRuntimeOptions): boolean {
  if (command === 'build') {
    return true;
  }

  if (isPreview) {
    return true;
  }

  return cfDevFlag === CF_DEV_ENABLED_VALUE;
}
