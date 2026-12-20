import { describe, expect, it } from 'vite-plus/test';
import {
  buildContactEmailMessage,
  escapeHtml,
  sanitizeHeaderText,
  sendContactEmail,
  type CloudflareEmailPayload,
} from './contactEmail';

describe('escapeHtml and sanitizeHeaderText', () => {
  it('escapes HTML control characters cleanly', () => {
    expect(escapeHtml('<script>alert("x" & \'y\')</script>')).toBe(
      '&lt;script&gt;alert(&quot;x&quot; &amp; &#39;y&#39;)&lt;/script&gt;',
    );
  });

  it('strips CR/LF header injection sequences', () => {
    expect(sanitizeHeaderText('Alex\r\nBcc: attacker@evil.example')).toBe(
      'Alex Bcc: attacker@evil.example',
    );
  });
});

describe('buildContactEmailMessage', () => {
  it('builds plain-text and escaped HTML bodies with sanitized subject and replyTo', () => {
    const message = buildContactEmailMessage({
      fromEmail: 'no-reply@jazicorn.dev',
      toEmail: 'jazicorndev@gmail.com',
      submission: {
        inquiryType: 'project',
        name: 'Alex <Rivera>\r\n',
        firstName: 'Alex',
        email: 'alex@studio.example',
        organizationUrl: 'https://studio.example',
        message: 'Line 1\n<b>Bold?</b>',
      },
    });

    expect(message.from).toBe('no-reply@jazicorn.dev');
    expect(message.to).toBe('jazicorndev@gmail.com');
    expect(message.replyTo).toBe('alex@studio.example');
    expect(message.subject).toBe('[jazicorn.dev · PROJECT] New message from Alex <Rivera>');
    expect(message.text).toContain('Organization / Link: https://studio.example');
    expect(message.text).toContain('Line 1\n<b>Bold?</b>');
    expect(message.html).toContain('&lt;b&gt;Bold?&lt;/b&gt;');
    expect(message.html).not.toContain('<b>Bold?</b>');
  });
});

describe('sendContactEmail', () => {
  it('forwards payload to the Workers send-email binding and propagates errors', async () => {
    const sent: CloudflareEmailPayload[] = [];
    const payload = buildContactEmailMessage({
      fromEmail: 'no-reply@jazicorn.dev',
      toEmail: 'jazicorndev@gmail.com',
      submission: {
        inquiryType: 'hello',
        name: 'Alex Rivera',
        firstName: 'Alex',
        email: 'alex@studio.example',
        organizationUrl: '',
        message: 'Hello!',
      },
    });

    await sendContactEmail(
      {
        send: async (message) => {
          sent.push(message);
        },
      },
      payload,
    );

    expect(sent).toEqual([payload]);

    await expect(
      sendContactEmail(
        {
          send: async () => {
            throw new Error('domain not onboarded');
          },
        },
        payload,
      ),
    ).rejects.toThrow('domain not onboarded');
  });
});
