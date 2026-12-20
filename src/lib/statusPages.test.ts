import { describe, expect, it } from 'vite-plus/test';
import { getStatusPageConfig, resolveHttpStatusCode, type HttpStatusCode } from './statusPages';

const ALL_STATUS_CODES: readonly HttpStatusCode[] = [403, 404, 500, 503];

describe('resolveHttpStatusCode', () => {
  it('extracts supported status codes from Response instances', () => {
    expect(resolveHttpStatusCode(new Response(null, { status: 403 }))).toBe(403);
    expect(resolveHttpStatusCode(new Response(null, { status: 404 }))).toBe(404);
    expect(resolveHttpStatusCode(new Response(null, { status: 503 }))).toBe(503);
    expect(resolveHttpStatusCode(new Response(null, { status: 500 }))).toBe(500);
  });

  it('extracts supported status codes from status and statusCode properties', () => {
    expect(resolveHttpStatusCode({ status: 403 })).toBe(403);
    expect(resolveHttpStatusCode({ statusCode: 404 })).toBe(404);
    expect(resolveHttpStatusCode(Object.assign(new Error('Maintenance'), { status: 503 }))).toBe(
      503,
    );
  });

  it('defaults unknown, unsupported, or malformed errors to 500', () => {
    expect(resolveHttpStatusCode(new Error('Unhandled crash'))).toBe(500);
    expect(resolveHttpStatusCode(new Response(null, { status: 418 }))).toBe(500);
    expect(resolveHttpStatusCode({ status: 200 })).toBe(500);
    expect(resolveHttpStatusCode({ status: 404.5 })).toBe(500);
    expect(resolveHttpStatusCode(null)).toBe(500);
    expect(resolveHttpStatusCode('unexpected')).toBe(500);
  });
});

describe('getStatusPageConfig', () => {
  it('maps each supported HTTP status to its designated visual theme', () => {
    expect(getStatusPageConfig(404).theme).toBe('light');
    expect(getStatusPageConfig(500).theme).toBe('dark');
    expect(getStatusPageConfig(403).theme).toBe('sakura');
    expect(getStatusPageConfig(503).theme).toBe('sky');
  });

  it.each(ALL_STATUS_CODES)(
    'assigns optimized mp4/webm clips, static webp poster, and labels for HTTP %i',
    (code) => {
      const config = getStatusPageConfig(code);

      expect(config.code).toBe(code);
      expect(config.mascot.mp4Src).toMatch(/^\/videos\/mascot\/.+\.mp4$/);
      expect(config.mascot.webmSrc).toMatch(/^\/videos\/mascot\/.+\.webm$/);
      expect(config.mascot.posterSrc).toMatch(/^\/images\/.+\.webp$/);
      expect(config.mascot.alt.length).toBeGreaterThan(0);
      expect(config.mascot.stageLabel.length).toBeGreaterThan(0);
    },
  );

  it('wires retry recovery for 500 and external plus mailto fallbacks for 503', () => {
    const serverError = getStatusPageConfig(500);
    const maintenance = getStatusPageConfig(503);

    expect(serverError.primaryAction.kind).toBe('retry');
    expect(maintenance.primaryAction).toEqual(
      expect.objectContaining({
        kind: 'external',
        href: expect.stringMatching(/^https:\/\//),
      }),
    );
    expect(maintenance.secondaryAction.kind).toBe('mailto');
  });
});
