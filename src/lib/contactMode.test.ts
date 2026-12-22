import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vite-plus/test';
import * as site from '../config/site';
import { Route } from '../routes/contact';
import { submitContactInquiry, type ContactSubmitPayload } from '../server/contactSubmit';
import { INITIAL_CONTACT_VALUES } from './contactForm';

// The unit runner has no Start compiler. Exercise the real handler without HTTP.
vi.mock('@tanstack/react-start', () => ({
  createServerFn: () => ({
    validator: (parse: (input: unknown) => ContactSubmitPayload) => ({
      handler:
        (handle: typeof submitContactInquiry) =>
        ({ data }: { data: ContactSubmitPayload }) =>
          handle({ data: parse(data) }),
    }),
  }),
}));

function renderContactPage() {
  const Page = Route.options.component;
  if (!Page) throw new Error('Missing Contact route component');
  return renderToStaticMarkup(createElement(Page));
}

describe('contact mode', () => {
  afterEach(() => vi.restoreAllMocks());

  it('offers a copyable inbox link without form controls and rejects direct submissions', async () => {
    const contact = site.getSiteContact({ contactMode: 'email' });
    vi.spyOn(site, 'SITE_CONTACT', 'get').mockReturnValue(contact);
    const html = renderContactPage();
    expect(html).toContain('href="mailto:jazicorndev@gmail.com"');
    expect(html).toContain('aria-label="Copy email"');
    expect(html).not.toContain('<form');
    expect(html).not.toContain('hello@jazicorn.dev');

    const result = await submitContactInquiry({
      data: {
        ...INITIAL_CONTACT_VALUES,
        name: 'Alex',
        email: 'alex@example.com',
        message: 'Hello!',
        turnstileToken: 'unused',
        website: '',
      },
    });
    expect(result).toMatchObject({
      ok: false,
      errorCode: 'form-disabled',
      message: expect.stringContaining(contact.email),
    });
  });

  it('restores the form, public alias and server validation together', async () => {
    const contact = site.getSiteContact({ contactMode: 'form' });
    vi.spyOn(site, 'SITE_CONTACT', 'get').mockReturnValue(contact);
    const html = renderContactPage();
    expect(html).toContain('href="mailto:hello@jazicorn.dev"');
    expect(html).toContain('<form');
    expect(html).not.toContain('jazicorndev@gmail.com');

    const result = await submitContactInquiry({
      data: { ...INITIAL_CONTACT_VALUES, turnstileToken: '', website: '' },
    });
    expect(result).toMatchObject({ ok: false, errorCode: 'validation' });
  });
});
