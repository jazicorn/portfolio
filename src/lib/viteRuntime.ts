import type { ConfigEnv } from 'vite-plus';

export interface CloudflareRuntimeOptions {
  readonly command: ConfigEnv['command'];
  readonly isPreview?: ConfigEnv['isPreview'];
  readonly cfDevFlag?: string;
}

const CF_DEV_ENABLED_VALUE = '1';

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
