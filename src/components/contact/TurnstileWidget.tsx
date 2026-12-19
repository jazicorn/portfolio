import { useEffect, useRef } from 'react';
import styles from './TurnstileWidget.module.css';

const TURNSTILE_SCRIPT_ID = 'cf-turnstile-api-script';
const TURNSTILE_SCRIPT_SRC =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

interface TurnstileRenderOptions {
  readonly sitekey: string;
  readonly action: string;
  readonly theme: 'light' | 'dark' | 'auto';
  readonly callback: (token: string) => void;
  readonly 'expired-callback': () => void;
  readonly 'error-callback': () => void;
}

interface TurnstileApi {
  render(container: HTMLElement, options: TurnstileRenderOptions): string;
  reset(widgetId?: string): void;
  remove(widgetId?: string): void;
}

interface WindowWithTurnstile extends Window {
  turnstile?: TurnstileApi;
}

export interface TurnstileWidgetProps {
  readonly siteKey: string;
  readonly action: string;
  readonly resetCounter: number;
  readonly onTokenChange: (token: string) => void;
}

/**
 * Explicit-render Cloudflare Turnstile widget with single-use token reset support
 * and clean unmount removal.
 */
export function TurnstileWidget({
  siteKey,
  action,
  resetCounter,
  onTokenChange,
}: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);
  const callbackRef = useRef(onTokenChange);

  useEffect(() => {
    callbackRef.current = onTokenChange;
  }, [onTokenChange]);

  useEffect(() => {
    if (!siteKey.trim() || typeof window === 'undefined') {
      return;
    }

    let isCancelled = false;

    void loadTurnstileApi().then((api) => {
      if (isCancelled || !api || !containerRef.current) {
        return;
      }

      widgetIdRef.current = api.render(containerRef.current, {
        sitekey: siteKey,
        action,
        theme: 'light',
        callback: (token) => callbackRef.current(token),
        'expired-callback': () => callbackRef.current(''),
        'error-callback': () => callbackRef.current(''),
      });
    });

    return () => {
      isCancelled = true;
      const api = (window as WindowWithTurnstile).turnstile;

      if (api && widgetIdRef.current) {
        api.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [siteKey, action]);

  useEffect(() => {
    if (resetCounter === 0 || typeof window === 'undefined') {
      return;
    }

    const api = (window as WindowWithTurnstile).turnstile;

    if (api && widgetIdRef.current) {
      api.reset(widgetIdRef.current);
      callbackRef.current('');
    }
  }, [resetCounter]);

  return <div className={styles.widget} ref={containerRef} />;
}

function loadTurnstileApi(): Promise<TurnstileApi | null> {
  if (typeof window === 'undefined') {
    return Promise.resolve(null);
  }

  const existingApi = (window as WindowWithTurnstile).turnstile;

  if (existingApi) {
    return Promise.resolve(existingApi);
  }

  return new Promise((resolve) => {
    const existingScript = document.getElementById(TURNSTILE_SCRIPT_ID);

    if (existingScript instanceof HTMLScriptElement) {
      existingScript.addEventListener(
        'load',
        () => resolve((window as WindowWithTurnstile).turnstile ?? null),
        { once: true },
      );
      existingScript.addEventListener('error', () => resolve(null), { once: true });
      return;
    }

    const script = document.createElement('script');
    script.id = TURNSTILE_SCRIPT_ID;
    script.src = TURNSTILE_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.addEventListener(
      'load',
      () => resolve((window as WindowWithTurnstile).turnstile ?? null),
      { once: true },
    );
    script.addEventListener('error', () => resolve(null), { once: true });
    document.head.appendChild(script);
  });
}
