export type InquiryType = 'role' | 'project' | 'collaboration' | 'hello';

export type ContactDeliveryMode = 'delivered' | 'preview';

export const CONTACT_FIELD_LIMITS = {
  nameMax: 120,
  emailMax: 254,
  organizationUrlMax: 256,
  messageMax: 4000,
} as const;

export interface InquiryOption {
  readonly id: InquiryType;
  readonly label: string;
}

export interface ContactFormValues {
  readonly inquiryType: InquiryType;
  readonly name: string;
  readonly email: string;
  readonly organizationUrl: string;
  readonly message: string;
}

export type ContactFormField = 'name' | 'email' | 'organizationUrl' | 'message';

export type ContactFormErrors = Partial<Record<ContactFormField, string>>;

export interface ContactSubmission {
  readonly inquiryType: InquiryType;
  readonly name: string;
  readonly firstName: string;
  readonly email: string;
  readonly organizationUrl: string;
  readonly message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UNSAFE_SCHEME_PATTERN = /^(?:javascript|data|vbscript):/i;
const URL_SCHEME_PATTERN = /^[a-z][a-z0-9+.-]*:/i;

export const INITIAL_CONTACT_VALUES: ContactFormValues = {
  inquiryType: 'role',
  name: '',
  email: '',
  organizationUrl: '',
  message: '',
};

export const INQUIRY_OPTIONS: readonly InquiryOption[] = [
  { id: 'role', label: 'ROLE / FULL-TIME' },
  { id: 'project', label: 'PROJECT' },
  { id: 'collaboration', label: 'COLLABORATION' },
  { id: 'hello', label: 'HELLO' },
];

const CONTACT_FORM_FIELD_ORDER: readonly ContactFormField[] = [
  'name',
  'email',
  'organizationUrl',
  'message',
];

/**
 * Validates contact form fields and returns a map of field-specific error messages.
 */
export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedOrg = values.organizationUrl.trim();
  const trimmedMessage = values.message.trim();

  if (!trimmedName) {
    errors.name = 'Please enter your name.';
  } else if (trimmedName.length > CONTACT_FIELD_LIMITS.nameMax) {
    errors.name = `Name must be ${CONTACT_FIELD_LIMITS.nameMax} characters or fewer.`;
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (
    trimmedEmail.length > CONTACT_FIELD_LIMITS.emailMax ||
    !EMAIL_PATTERN.test(trimmedEmail)
  ) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedOrg.length > CONTACT_FIELD_LIMITS.organizationUrlMax) {
    errors.organizationUrl = `Organization or link must be ${CONTACT_FIELD_LIMITS.organizationUrlMax} characters or fewer.`;
  } else if (trimmedOrg && !isSafeOrganizationInput(trimmedOrg)) {
    errors.organizationUrl = 'Enter an organization name or a valid https:// URL.';
  }

  if (!trimmedMessage) {
    errors.message = 'Please share a brief note about your project or role.';
  } else if (trimmedMessage.length > CONTACT_FIELD_LIMITS.messageMax) {
    errors.message = `Message must be ${CONTACT_FIELD_LIMITS.messageMax} characters or fewer.`;
  }

  return errors;
}

/**
 * Checks whether a validation error object contains any field errors.
 */
export function hasContactFormErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

/**
 * Returns the first field in visual order that has a validation error, or null when valid.
 */
export function getFirstErrorField(errors: ContactFormErrors): ContactFormField | null {
  return CONTACT_FORM_FIELD_ORDER.find((field) => Boolean(errors[field])) ?? null;
}

/**
 * Builds a normalized ContactSubmission payload from validated form values.
 */
export function createContactSubmission(values: ContactFormValues): ContactSubmission {
  const name = values.name.trim();

  return {
    inquiryType: values.inquiryType,
    name,
    firstName: extractFirstName(name),
    email: values.email.trim(),
    organizationUrl: values.organizationUrl.trim(),
    message: values.message.trim(),
  };
}

/**
 * Extracts the sender's first whitespace-delimited name token for confirmation copy.
 */
export function extractFirstName(fullName: string): string {
  const trimmed = fullName.trim();

  if (!trimmed) {
    return 'there';
  }

  return trimmed.split(/\s+/)[0] ?? trimmed;
}

/**
 * Formats an external HTTPS link for clean display in the Contact channels table
 * (e.g. `https://github.example/jazicorn` -> `github.example/jazicorn`).
 */
export function formatChannelDisplayUrl(href: string): string {
  const trimmed = href.trim();

  if (!trimmed) {
    return '';
  }

  return trimmed
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .replace(/\/+$/, '');
}

function isSafeOrganizationInput(value: string): boolean {
  if (UNSAFE_SCHEME_PATTERN.test(value)) {
    return false;
  }

  if (!URL_SCHEME_PATTERN.test(value)) {
    return true;
  }

  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}
