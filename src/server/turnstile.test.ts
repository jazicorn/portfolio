import { describe, expect, it, vi } from 'vite-plus/test';
import { CONTACT_TURNSTILE_ACTION, parseAllowedHostnames, verifyTurnstileToken } from './turnstile';

function createStubFetch(status: number, jsonBody: unknown): typeof fetch {
  return (async () =>
    new Response(JSON.stringify(jsonBody), {
      status,
      headers: { 'Content-Type': 'application/json' },
    })) as typeof fetch;
}

describe('parseAllowedHostnames', () => {
  it('normalizes comma-separated hostnames and ignores empty segments', () => {
    const allowed = parseAllowedHostnames(' Jazicorn.dev , , localhost ');

    expect(Array.from(allowed)).toEqual(['jazicorn.dev', 'localhost']);
    expect(parseAllowedHostnames(undefined).size).toBe(0);
  });
});

describe('verifyTurnstileToken', () => {
  const allowedHostnames = parseAllowedHostnames('jazicorn.dev');

  it.each([
    null,
    { success: true, action: 'contact', hostname: 'jazicorn.dev', 'error-codes': [1] },
  ])('rejects malformed verification payloads without throwing: %j', async (body) => {
    const result = await verifyTurnstileToken({
      token: 'valid-token',
      secret: 'test-secret',
      expectedHostnames: allowedHostnames,
      fetchImpl: createStubFetch(200, body),
    });
    expect(result).toEqual({ ok: false, reason: 'siteverify-invalid-response', errorCodes: [] });
  });

  it('succeeds when siteverify returns success, expected action, and allowed hostname', async () => {
    const result = await verifyTurnstileToken({
      token: 'valid-token-123',
      secret: 'test-secret',
      expectedHostnames: allowedHostnames,
      remoteIp: '203.0.113.10',
      fetchImpl: createStubFetch(200, {
        success: true,
        action: CONTACT_TURNSTILE_ACTION,
        hostname: 'jazicorn.dev',
      }),
    });

    expect(result).toEqual({
      ok: true,
      hostname: 'jazicorn.dev',
      action: CONTACT_TURNSTILE_ACTION,
    });
  });

  it('fails closed on empty or oversized tokens and empty hostname allowlists', async () => {
    const emptyToken = await verifyTurnstileToken({
      token: '   ',
      secret: 'test-secret',
      expectedHostnames: allowedHostnames,
    });
    const oversizedToken = await verifyTurnstileToken({
      token: 'x'.repeat(2049),
      secret: 'test-secret',
      expectedHostnames: allowedHostnames,
    });
    const emptyAllowlist = await verifyTurnstileToken({
      token: 'valid-token',
      secret: 'test-secret',
      expectedHostnames: new Set(),
    });

    expect(emptyToken.ok).toBe(false);
    expect(oversizedToken.ok).toBe(false);
    expect(emptyAllowlist.ok).toBe(false);
  });

  it('rejects action mismatch, unapproved hostnames, and unsuccessful verifications', async () => {
    const wrongAction = await verifyTurnstileToken({
      token: 'valid-token',
      secret: 'test-secret',
      expectedHostnames: allowedHostnames,
      fetchImpl: createStubFetch(200, {
        success: true,
        action: 'signup',
        hostname: 'jazicorn.dev',
      }),
    });

    const wrongHost = await verifyTurnstileToken({
      token: 'valid-token',
      secret: 'test-secret',
      expectedHostnames: allowedHostnames,
      fetchImpl: createStubFetch(200, {
        success: true,
        action: CONTACT_TURNSTILE_ACTION,
        hostname: 'evil.example',
      }),
    });

    const rejected = await verifyTurnstileToken({
      token: 'replayed-token',
      secret: 'test-secret',
      expectedHostnames: allowedHostnames,
      fetchImpl: createStubFetch(200, {
        success: false,
        'error-codes': ['timeout-or-duplicate'],
      }),
    });

    expect(wrongAction.ok).toBe(false);
    expect(wrongHost.ok).toBe(false);
    expect(rejected).toEqual({
      ok: false,
      reason: 'siteverify-rejected',
      errorCodes: ['timeout-or-duplicate'],
    });
  });

  it('fails closed on non-2xx HTTP status or network errors', async () => {
    const httpError = await verifyTurnstileToken({
      token: 'valid-token',
      secret: 'test-secret',
      expectedHostnames: allowedHostnames,
      fetchImpl: createStubFetch(503, {}),
    });

    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    const networkError = await verifyTurnstileToken({
      token: 'valid-token',
      secret: 'test-secret',
      expectedHostnames: allowedHostnames,
      fetchImpl: (async () => {
        throw new Error('upstream timeout', { cause: 'valid-token' });
      }) as typeof fetch,
    });

    const diagnostics = log.mock.calls;
    log.mockRestore();
    expect(diagnostics).toEqual([[expect.any(String)]]);
    expect(diagnostics.flat().join(' ')).not.toContain('valid-token');
    expect(httpError.ok).toBe(false);
    expect(networkError.ok).toBe(false);
  });
});
