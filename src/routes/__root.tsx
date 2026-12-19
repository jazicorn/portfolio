import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { NotFoundView } from '../components/NotFoundView';
import { SiteShell } from '../components/SiteShell';
import { SmoothScrollProvider } from '../components/motion/SmoothScrollProvider';
import { SITE_ASSETS, SITE_META } from '../config/site';
import { buildPageHead } from '../lib/seo';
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
        { rel: 'icon', type: 'image/svg+xml', href: SITE_ASSETS.favicon },
        { rel: 'stylesheet', href: globalCssUrl },
        ...defaultHead.links,
      ],
    };
  },
  component: RootComponent,
  notFoundComponent: NotFoundView,
});

function RootComponent() {
  return (
    <RootDocument>
      <SmoothScrollProvider>
        <SiteShell>
          <Outlet />
        </SiteShell>
      </SmoothScrollProvider>
    </RootDocument>
  );
}

interface RootDocumentProps {
  readonly children: ReactNode;
}

function RootDocument({ children }: RootDocumentProps) {
  return (
    <html lang={SITE_META.lang}>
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
