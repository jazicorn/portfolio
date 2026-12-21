import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { NotFoundView } from '../components/NotFoundView';
import { RouteErrorView } from '../components/RouteErrorView';
import { SiteShell } from '../components/SiteShell';
import { SmoothScrollProvider } from '../components/motion/SmoothScrollProvider';
import { SITE_META } from '../config/site';
import { buildPreloaderBootstrapScript } from '../lib/preloaderState';
import { buildPageHead, buildSiteIconLinks, buildSiteStructuredDataScript } from '../lib/seo';
import globalCssUrl from '../styles/global.css?url';

export const Route = createRootRoute({
  head: () => {
    const defaultHead = buildPageHead();

    return {
      meta: [
        { charSet: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#09090b' },
        ...defaultHead.meta,
      ],
      links: [
        ...buildSiteIconLinks(),
        { rel: 'stylesheet', href: globalCssUrl },
        ...defaultHead.links,
      ],
      scripts: [{ children: buildPreloaderBootstrapScript() }, buildSiteStructuredDataScript()],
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
