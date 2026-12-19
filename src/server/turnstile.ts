const TURNSTILE_SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const TURNSTILE_TIMEOUT_MS = 10_000;
const MAX_TURNSTILE_TOKEN_LENGTH = 2048;

export const CONTACT_TURNSTILE_ACTION = 'contact';

export interface TurnstileSiteverifyResponse {
  readonly success?: boolean;
  readonly action?: string;
  readonly hostname?: string;
  readonly 'error-codes'?: readonly string[];
}

export interface VerifyTurnstileOptions {
  readonly token: string;
  readonly secret: string;
  readonly expectedAction?: string;
  readonly expectedHostnames: ReadonlySet<string>;
  readonly remoteIp?: string;
  readonly fetchImpl?: typeof fetch;
}

export type TurnstileVerificationResult =
  | { readonly ok: true; readonly hostname: string; readonly action: string }
  | { readonly ok: false; readonly reason: string; readonly errorCodes: readonly string[] };

/**
 * Parses a comma-separated hostname allowlist into a normalized lowercase Set.
 */
export function parseAllowedHostnames(rawHostnames: string | undefined): ReadonlySet<string> {
  if (!rawHostnames) {
    return new Set();
  }

  const normalized = rawHostnames
    .split(',')
    .map((entry) => entry.trim().toLowerCase())
    .filter(Boolean);

  return new Set(normalized);
}

/**
 * Performs canonical server-side Cloudflare Turnstile siteverify validation.
 * Fails closed on invalid tokens, missing allowlists, network/timeout errors,
 * non-2xx responses, or action/hostname mismatches.
 */
export async function verifyTurnstileToken({
  token,
  secret,
  expectedAction = CONTACT_TURNSTILE_ACTION,
  expectedHostnames,
  remoteIp,
  fetchImpl = fetch,
}: VerifyTurnstileOptions): Promise<TurnstileVerificationResult> {
  const trimmedToken = token.trim();
  const trimmedSecret = secret.trim();

  if (
    !trimmedToken ||
    trimmedToken.length > MAX_TURNSTILE_TOKEN_LENGTH ||
    !trimmedSecret ||
    expectedHostnames.size === 0
  ) {
    return {
      ok: false,
      reason: 'invalid-request-configuration',
      errorCodes: [],
    };
  }

  const body = new URLSearchParams({
    secret: trimmedSecret,
    response: trimmedToken,
  });

  if (remoteIp?.trim()) {
    body.set('remoteip', remoteIp.trim());
  }

  let payload: TurnstileSiteverifyResponse;

  try {
    const response = await fetchImpl(TURNSTILE_SITEVERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      signal: AbortSignal.timeout(TURNSTILE_TIMEOUT_MS),
      body,
    });

    if (!response.ok) {
      return {
        ok: false,
        reason: `siteverify-http-${response.status}`,
        errorCodes: [],
      };
    }

    payload = (await response.json()) as TurnstileSiteverifyResponse;
  } catch (error) {
    console.error('Turnstile siteverify request failed; failing closed.', error);
    return {
      ok: false,
      reason: 'siteverify-network-error',
      errorCodes: [],
    };
  }

  const errorCodes = Array.isArray(payload['error-codes']) ? payload['error-codes'] : [];
  const returnedAction = typeof payload.action === 'string' ? payload.action : '';
  const returnedHostname =
    typeof payload.hostname === 'string' ? payload.hostname.trim().toLowerCase() : '';

  if (
    payload.success !== true ||
    returnedAction !== expectedAction ||
    !expectedHostnames.has(returnedHostname)
  ) {
    return {
      ok: false,
      reason: 'siteverify-rejected',
      errorCodes,
    };
  }

  return {
    ok: true,
    hostname: returnedHostname,
    action: returnedAction,
  };
}
