import { useEffect, useRef } from 'react';
import styles from './TurnstileWidget.module.css';

const TURNSTILE_SCRIPT_ID = 'cf-turnstile-api-script';
const SCRIPT_TIMEOUT_MS = 12_000;
const TURNSTILE_SCRIPT_SRC =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

interface TurnstileRenderOptions {
  readonly sitekey: string;
  readonly action: string;
  readonly theme: 'light' | 'dark' | 'auto';
  readonly callback: (token: string) => void;
  readonly 'expired-callback': () => void;
  readonly 'error-callback': () => void;
  readonly 'timeout-callback': () => void;
}

interface TurnstileApi {
  render(container: HTMLElement, options: TurnstileRenderOptions): string;
  remove(widgetId: string): void;
}

interface WindowWithTurnstile extends Window {
  turnstile?: TurnstileApi;
}

export interface TurnstileWidgetProps {
  readonly siteKey: string;
  readonly action: string;
  /** Empty means awaiting a challenge; null allows the form to retry a failed widget. */
  readonly onTokenChange: (token: string | null) => void;
}

/**
 * Explicit-render Cloudflare Turnstile widget with single-use token reset support
 * and clean unmount removal.
 */
export function TurnstileWidget({ siteKey, action, onTokenChange }: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!siteKey.trim() || !container) return;
    let isCancelled = false;
    let removeWidget: (() => void) | undefined;
    const update = (token: string | null) => {
      if (!isCancelled) onTokenChange(token);
    };
    void loadTurnstileApi()
      .then((api) => {
        if (isCancelled) return;
        const widgetId = api.render(container, {
          sitekey: siteKey,
          action,
          theme: 'light',
          callback: update,
          'expired-callback': () => update(''),
          'timeout-callback': () => update(''),
          'error-callback': () => update(null),
        });
        removeWidget = () => api.remove(widgetId);
      })
      .catch(() => update(null));

    return () => {
      isCancelled = true;
      removeWidget?.();
    };
  }, [siteKey, action, onTokenChange]);

  return <div className={styles.widget} ref={containerRef} />;
}

/** Share a pending script across remounts, but never reuse a failed script. */
export function loadTurnstileApi(): Promise<TurnstileApi> {
  const browser = window as WindowWithTurnstile;
  if (browser.turnstile) return Promise.resolve(browser.turnstile);

  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script#${TURNSTILE_SCRIPT_ID}`);
    const script = existing ?? document.createElement('script');
    const cleanup = () => {
      clearTimeout(timer);
      script.removeEventListener('load', loaded);
      script.removeEventListener('error', failed);
    };
    const failed = () => {
      cleanup();
      script.remove();
      reject(new Error('Turnstile API unavailable'));
    };
    const loaded = () => {
      if (!browser.turnstile) return failed();
      cleanup();
      resolve(browser.turnstile);
    };
    const timer = setTimeout(failed, SCRIPT_TIMEOUT_MS);
    script.addEventListener('load', loaded);
    script.addEventListener('error', failed);
    if (existing) return;
    script.id = TURNSTILE_SCRIPT_ID;
    script.src = TURNSTILE_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
  });
}
