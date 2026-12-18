import type { ReactNode } from 'react';
import { useIsMounted } from '../../motion/useIsMounted';

export interface ClientOnlyProps {
  readonly children: ReactNode;
  readonly fallback?: ReactNode;
}

/**
 * Renders `fallback` during SSR and pre-hydration, mounting `children` only on the client.
 */
export function ClientOnly({ children, fallback = null }: ClientOnlyProps) {
  const isMounted = useIsMounted();

  if (!isMounted) {
    return fallback;
  }

  return children;
}
