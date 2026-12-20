import { StatusView } from './StatusView';

/**
 * Custom 404 fallback rendered for unmatched routes via the shared StatusView.
 */
export function NotFoundView() {
  return <StatusView code={404} />;
}
