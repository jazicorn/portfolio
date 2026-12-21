import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vite-plus/test';
import { ContactForm } from './ContactForm';
import { loadTurnstileApi } from './TurnstileWidget';

vi.mock('../../server/contactSubmit', () => ({ submitContactInquiry: vi.fn() }));

describe('Contact form before hydration', () => {
  it('keeps inquiry fields out of the URL and prevents an unhandled native submission', () => {
    const html = renderToStaticMarkup(createElement(ContactForm, { onSubmitSuccess: vi.fn() }));
    expect(html).toMatch(/<form[^>]*method="post"/i);
    expect(html).toMatch(/<button(?=[^>]*type="submit")(?=[^>]*disabled)/i);
  });
});

describe('Contact verification loading', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('replaces a stalled script on retry and shares the new load across remounts', async () => {
    vi.useFakeTimers();
    let script: EventTarget | null = null;
    const head = { appendChild: vi.fn((element: EventTarget) => (script = element)) };
    const browser = {};
    vi.stubGlobal('window', browser);
    vi.stubGlobal('document', {
      head,
      querySelector: () => script,
      createElement: () => Object.assign(new EventTarget(), { remove: () => (script = null) }),
    });

    const stalled = expect(loadTurnstileApi()).rejects.toThrow();
    await vi.runAllTimersAsync();
    await stalled;
    const retry = Promise.all([loadTurnstileApi(), loadTurnstileApi()]);
    expect(head.appendChild).toHaveBeenCalledTimes(2);
    const api = { render: vi.fn(), remove: vi.fn() };
    Object.assign(browser, { turnstile: api });
    head.appendChild.mock.calls[1]?.[0].dispatchEvent(new Event('load'));
    await expect(retry).resolves.toEqual([api, api]);
    expect(vi.getTimerCount()).toBe(0);
  });
});
