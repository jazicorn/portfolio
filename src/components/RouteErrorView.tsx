import { useRouter, type ErrorComponentProps } from '@tanstack/react-router';
import { resolveHttpStatusCode } from '../lib/statusPages';
import { SiteShell } from './SiteShell';
import { StatusView } from './StatusView';

/**
 * Root error boundary view translating thrown route/runtime errors into
 * the corresponding Figma status page (500 Dark, 403 Sakura, 503 Sky, or 404 Light).
 */
export function RouteErrorView({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  const code = resolveHttpStatusCode(error);
  const headerTone = code === 500 ? 'dark' : 'light';

  const handleRetry = () => {
    if (typeof reset === 'function') {
      reset();
    }

    void router.invalidate();
  };

  return (
    <SiteShell headerTone={headerTone}>
      <StatusView code={code} onRetry={handleRetry} />
    </SiteShell>
  );
}
