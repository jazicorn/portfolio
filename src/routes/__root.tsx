import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { NotFoundView } from '../components/NotFoundView';
import { RouteErrorView } from '../components/RouteErrorView';
import { SiteShell } from '../components/SiteShell';
import { SmoothScrollProvider } from '../components/motion/SmoothScrollProvider';
import { SITE_META } from '../config/site';
import { buildPreloaderBootstrapScript } from '../lib/preloaderState';
import { buildSiteIconLinks, getRouteErrorHead } from '../lib/seo';
import { buildSiteStructuredData, buildStructuredDataScript } from '../lib/structuredData';
import globalCssUrl from '../styles/global.css?url';

export const Route = createRootRoute({
  head: ({ match }) => {
    const errorHead = getRouteErrorHead(match);

    return {
      meta: [
        { charSet: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#09090b' },
        ...(errorHead?.meta ?? []),
      ],
      links: [...buildSiteIconLinks(), { rel: 'stylesheet', href: globalCssUrl }],
      scripts: [
        { children: buildPreloaderBootstrapScript() },
        buildStructuredDataScript(buildSiteStructuredData()),
      ],
    };
  },
  shellComponent: RootDocument,
  component: RootComponent,
  notFoundComponent: NotFoundView,
  errorComponent: RouteErrorView,
});

function RootComponent() {
  return (
    <SmoothScrollProvider>
      <SiteShell>
        <Outlet />
      </SiteShell>
    </SmoothScrollProvider>
  );
}

interface RootDocumentProps {
  readonly children: ReactNode;
}

function RootDocument({ children }: RootDocumentProps) {
  return (
    // The pre-paint bootstrap owns the transient curtain attribute on this element.
    <html lang={SITE_META.lang} suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
