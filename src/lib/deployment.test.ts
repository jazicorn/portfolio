import { describe, expect, it } from 'vite-plus/test';
import config, { getContactBindings } from '../../cloudflare.config';
import { CONTACT_INBOX, getSiteContact, SITE_CONTACT, SITE_META } from '../config/site';
import { getPrerenderPages } from './prerender';
import { buildCanonicalUrl } from './seo';
import { assertContactBuildReady } from './viteRuntime';

describe('production Contact prerequisites', () => {
  const email = getSiteContact({ contactMode: 'email' });
  const form = getSiteContact({ contactMode: 'form' });

  it('deploys the selected mode and needs no Contact services for email links', () => {
    expect(config.worker.env).toEqual(getContactBindings(SITE_CONTACT));
    expect(getContactBindings(email)).toBeUndefined();
    expect(() => assertContactBuildReady(email)).not.toThrow();
  });

  it.each([undefined, '', '   '])('rejects form builds without a usable key: %j', (key) => {
    expect(() => assertContactBuildReady(form, key)).toThrow('VITE_TURNSTILE_SITE_KEY');
  });

  it('restricts form delivery to the inbox and references the secret without its value', () => {
    expect(() => assertContactBuildReady(form, 'public-site-key')).not.toThrow();
    const env = getContactBindings(form);
    expect(env?.EMAIL).toEqual({ type: 'send-email', destinationAddress: CONTACT_INBOX });
    expect(env?.CONTACT_TO_EMAIL.value).toBe(CONTACT_INBOX);
    expect(env?.CONTACT_FROM_EMAIL.value).toBe('no-reply@jazicorn.dev');
    expect(env?.TURNSTILE_HOSTNAMES.value).toBe(new URL(SITE_META.origin).hostname);
    expect(env?.TURNSTILE_SECRET).toEqual({ type: 'secret' });
  });
});

it('serves folder indexes at canonical paths and passes unknown paths to the router', () => {
  const canonicalPaths = getPrerenderPages().map(
    ({ path }) => new URL(buildCanonicalUrl(path)).pathname,
  );
  expect(canonicalPaths.filter((path) => path.endsWith('/'))).toEqual(['/']);
  expect(config.worker.assets).toMatchObject({
    htmlHandling: 'drop-trailing-slash',
    notFoundHandling: 'none',
  });
});
