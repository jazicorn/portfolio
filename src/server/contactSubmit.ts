import { createServerFn } from '@tanstack/react-start';
import { getRequestHeader, getRequestIP } from '@tanstack/react-start/server';
import { SITE_CONTACT } from '../config/site';
import {
  createContactSubmission,
  hasContactFormErrors,
  validateContactForm,
  type ContactDeliveryMode,
  type ContactFormErrors,
  type ContactFormValues,
  type ContactSubmission,
  type InquiryType,
} from '../lib/contactForm';
import {
  buildContactEmailMessage,
  sendContactEmail,
  type SendEmailBindingLike,
} from './contactEmail';
import { CONTACT_TURNSTILE_ACTION, parseAllowedHostnames, verifyTurnstileToken } from './turnstile';

export interface ContactSubmitPayload extends ContactFormValues {
  readonly turnstileToken: string;
  readonly website: string;
}

export type ContactSubmitResult =
  | {
      readonly ok: true;
      readonly mode: ContactDeliveryMode;
      readonly submission: ContactSubmission;
    }
  | {
      readonly ok: false;
      readonly errorCode:
        | 'validation'
        | 'bot-rejected'
        | 'turnstile-failed'
        | 'not-configured'
        | 'delivery-failed';
      readonly message: string;
      readonly fieldErrors?: ContactFormErrors;
    };

interface ContactRuntimeEnv {
  readonly EMAIL?: SendEmailBindingLike;
  readonly TURNSTILE_SECRET?: string;
  readonly TURNSTILE_HOSTNAMES?: string;
  readonly CONTACT_FROM_EMAIL?: string;
  readonly CONTACT_TO_EMAIL?: string;
}

const VALID_INQUIRY_TYPES = new Set<InquiryType>(['role', 'project', 'collaboration', 'hello']);
const DEFAULT_FROM_EMAIL = 'no-reply@jazicorn.dev';
const DEFAULT_TO_EMAIL = 'jazicorndev@gmail.com';
const WORKERS_ENV_MODULE = 'cloudflare:workers';

/**
 * Validates and normalizes untrusted client RPC input before the server handler executes.
 */
function parseContactPayload(input: unknown): ContactSubmitPayload {
  const record = isRecord(input) ? input : {};
  const rawType = typeof record.inquiryType === 'string' ? record.inquiryType : 'role';
  const inquiryType: InquiryType = VALID_INQUIRY_TYPES.has(rawType as InquiryType)
    ? (rawType as InquiryType)
    : 'role';

  return {
    inquiryType,
    name: typeof record.name === 'string' ? record.name : '',
    email: typeof record.email === 'string' ? record.email : '',
    organizationUrl: typeof record.organizationUrl === 'string' ? record.organizationUrl : '',
    message: typeof record.message === 'string' ? record.message : '',
    turnstileToken: typeof record.turnstileToken === 'string' ? record.turnstileToken : '',
    website: typeof record.website === 'string' ? record.website : '',
  };
}

/**
 * TanStack Start server function validating contact inquiries, verifying Cloudflare Turnstile
 * tokens server-side, and delivering transactional emails via the Workers EMAIL binding.
 */
export const submitContactInquiry = createServerFn({ method: 'POST' })
  .validator((input: ContactSubmitPayload) => parseContactPayload(input))
  .handler(async ({ data }): Promise<ContactSubmitResult> => {
    if (data.website.trim().length > 0) {
      return {
        ok: false,
        errorCode: 'bot-rejected',
        message: `Unable to process this request. Please email ${SITE_CONTACT.email} directly.`,
      };
    }

    const fieldErrors = validateContactForm(data);

    if (hasContactFormErrors(fieldErrors)) {
      return {
        ok: false,
        errorCode: 'validation',
        message: 'Please review the highlighted fields and try again.',
        fieldErrors,
      };
    }

    const submission = createContactSubmission(data);
    const runtimeEnv = await resolveContactRuntimeEnv();
    const isDevRuntime = Boolean(import.meta.env.DEV);
    const hasTurnstileSecret = Boolean(runtimeEnv.TURNSTILE_SECRET?.trim());
    const hasEmailBinding = isSendEmailBinding(runtimeEnv.EMAIL);

    if (!hasTurnstileSecret && !hasEmailBinding && isDevRuntime) {
      return {
        ok: true,
        mode: 'preview',
        submission,
      };
    }

    if (!hasTurnstileSecret) {
      return {
        ok: false,
        errorCode: 'not-configured',
        message: `Contact verification is not configured on this environment. Please email ${SITE_CONTACT.email} directly.`,
      };
    }

    const allowedHostnames = parseAllowedHostnames(runtimeEnv.TURNSTILE_HOSTNAMES);
    const clientIp =
      getRequestHeader('cf-connecting-ip') ?? getRequestIP({ xForwardedFor: true }) ?? undefined;

    const verification = await verifyTurnstileToken({
      token: data.turnstileToken,
      secret: runtimeEnv.TURNSTILE_SECRET ?? '',
      expectedAction: CONTACT_TURNSTILE_ACTION,
      expectedHostnames: allowedHostnames,
      remoteIp: clientIp,
    });

    if (!verification.ok) {
      return {
        ok: false,
        errorCode: 'turnstile-failed',
        message: 'Bot verification failed or expired. Please complete the check and try again.',
      };
    }

    if (!hasEmailBinding || !runtimeEnv.EMAIL) {
      return {
        ok: false,
        errorCode: 'not-configured',
        message: `Email delivery is not configured on this environment. Please email ${SITE_CONTACT.email} directly.`,
      };
    }

    const emailPayload = buildContactEmailMessage({
      submission,
      fromEmail: runtimeEnv.CONTACT_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL,
      toEmail: runtimeEnv.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL,
    });

    try {
      await sendContactEmail(runtimeEnv.EMAIL, emailPayload);
      return {
        ok: true,
        mode: 'delivered',
        submission,
      };
    } catch (error) {
      console.error('Failed to send contact inquiry through Cloudflare EMAIL binding.', error);
      return {
        ok: false,
        errorCode: 'delivery-failed',
        message: `Message delivery failed temporarily. Please email ${SITE_CONTACT.email} directly.`,
      };
    }
  });

async function resolveContactRuntimeEnv(): Promise<ContactRuntimeEnv> {
  try {
    const workersModule = (await import(/* @vite-ignore */ WORKERS_ENV_MODULE)) as {
      readonly env?: ContactRuntimeEnv;
    };

    if (workersModule.env) {
      return workersModule.env;
    }
  } catch {
    // Expected outside the Cloudflare Workers runtime (e.g. local Node SSR dev).
  }

  return {
    TURNSTILE_SECRET: process.env.TURNSTILE_SECRET,
    TURNSTILE_HOSTNAMES: process.env.TURNSTILE_HOSTNAMES,
    CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
    CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
  };
}

function isSendEmailBinding(candidate: unknown): candidate is SendEmailBindingLike {
  return (
    typeof candidate === 'object' &&
    candidate !== null &&
    'send' in candidate &&
    typeof candidate.send === 'function'
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}
