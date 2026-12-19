import { describe, expect, it } from 'vite-plus/test';
import { shouldUseCloudflareRuntime } from './viteRuntime';

describe('shouldUseCloudflareRuntime', () => {
  it('enables Cloudflare during preview and TanStack Start prerendering', () => {
    const enabled = shouldUseCloudflareRuntime({
      command: 'serve',
      isPreview: true,
    });

    expect(enabled).toBe(true);
  });

  it('enables Cloudflare during production builds', () => {
    const enabled = shouldUseCloudflareRuntime({
      command: 'build',
      isPreview: false,
    });

    expect(enabled).toBe(true);
  });

  it('enables Cloudflare during local dev when CF_DEV=1 is set', () => {
    const enabled = shouldUseCloudflareRuntime({
      command: 'serve',
      isPreview: false,
      cfDevFlag: '1',
    });

    expect(enabled).toBe(true);
  });

  it('keeps default local dev on Node SSR when CF_DEV is unset or non-1', () => {
    const unsetResult = shouldUseCloudflareRuntime({
      command: 'serve',
      isPreview: false,
    });
    const zeroResult = shouldUseCloudflareRuntime({
      command: 'serve',
      isPreview: false,
      cfDevFlag: '0',
    });

    expect(unsetResult).toBe(false);
    expect(zeroResult).toBe(false);
  });
});
