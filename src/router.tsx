import { createRouter } from '@tanstack/react-router';
import { NotFoundView } from './components/NotFoundView';
import { routeTree } from './routeTree.gen';

/**
 * Creates a fresh TanStack Router instance per request for SSR and client hydration.
 */
export function getRouter() {
  return createRouter({
    routeTree,
    scrollRestoration: true,
    defaultNotFoundComponent: NotFoundView,
  });
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
