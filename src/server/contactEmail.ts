import { INQUIRY_OPTIONS, type ContactSubmission } from '../lib/contactForm';

/**
 * Cloudflare Email Service Workers binding message payload.
 */
export interface CloudflareEmailPayload {
  readonly from: string;
  readonly to: string;
  readonly replyTo: string;
  readonly subject: string;
  readonly text: string;
  readonly html: string;
}

/**
 * Minimal structural interface matching the Cloudflare Workers `send-email` binding.
 */
export interface SendEmailBindingLike {
  send(message: CloudflareEmailPayload): Promise<unknown>;
}

export interface BuildContactEmailOptions {
  readonly submission: ContactSubmission;
  readonly fromEmail: string;
  readonly toEmail: string;
}

const HTML_ESCAPE_MAP: Readonly<Record<string, string>> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/**
 * Escapes HTML special characters so untrusted user input cannot inject markup into emails.
 */
export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => HTML_ESCAPE_MAP[char] ?? char);
}

/**
 * Strips CR/LF control characters and collapses whitespace to prevent email header injection.
 */
export function sanitizeHeaderText(value: string): string {
  return value
    .replace(/[\r\n]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Builds a complete transactional email payload (both plain text and escaped HTML)
 * for Cloudflare Email Sending's Workers binding.
 */
export function buildContactEmailMessage({
  submission,
  fromEmail,
  toEmail,
}: BuildContactEmailOptions): CloudflareEmailPayload {
  const inquiryLabel =
    INQUIRY_OPTIONS.find((option) => option.id === submission.inquiryType)?.label ??
    submission.inquiryType.toUpperCase();
  const safeName = sanitizeHeaderText(submission.name);
  const safeEmail = sanitizeHeaderText(submission.email);
  const safeOrg = sanitizeHeaderText(submission.organizationUrl);
  const subject = `[jazicorn.dev · ${inquiryLabel}] New message from ${safeName}`;

  const textLines = [
    `New contact inquiry via jazicorn.dev`,
    '',
    `Type: ${inquiryLabel}`,
    `Name: ${safeName}`,
    `Email: ${safeEmail}`,
    ...(safeOrg ? [`Organization / Link: ${safeOrg}`] : []),
    '',
    'Message:',
    submission.message,
  ];

  const htmlRows = [
    `<p><strong>Type:</strong> ${escapeHtml(inquiryLabel)}</p>`,
    `<p><strong>Name:</strong> ${escapeHtml(safeName)}</p>`,
    `<p><strong>Email:</strong> ${escapeHtml(safeEmail)}</p>`,
    ...(safeOrg ? [`<p><strong>Organization / Link:</strong> ${escapeHtml(safeOrg)}</p>`] : []),
    `<hr />`,
    `<p style="white-space:pre-wrap">${escapeHtml(submission.message)}</p>`,
  ];

  return {
    from: sanitizeHeaderText(fromEmail),
    to: sanitizeHeaderText(toEmail),
    replyTo: safeEmail,
    subject,
    text: textLines.join('\n'),
    html: `<!doctype html><html><body>${htmlRows.join('')}</body></html>`,
  };
}

/**
 * Dispatches a built contact email payload through the Cloudflare Workers EMAIL binding.
 */
export async function sendContactEmail(
  binding: SendEmailBindingLike,
  payload: CloudflareEmailPayload,
): Promise<void> {
  await binding.send(payload);
}
