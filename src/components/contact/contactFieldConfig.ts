import { CONTACT_FIELD_LIMITS, type ContactFormField } from '../../lib/contactForm';

export interface ContactTextFieldConfig {
  readonly field: ContactFormField;
  readonly id: string;
  readonly label: string;
  readonly placeholder: string;
  readonly maxLength: number;
  readonly autoComplete?: string;
  readonly inputType?: 'text' | 'email';
  readonly multiline?: boolean;
  readonly required: boolean;
}

export const CONTACT_FIELD_IDS: Readonly<Record<ContactFormField, string>> = {
  name: 'contact-name',
  email: 'contact-email',
  organizationUrl: 'contact-org',
  message: 'contact-message',
};

export const CONTACT_TEXT_FIELDS: readonly ContactTextFieldConfig[] = [
  {
    field: 'name',
    id: CONTACT_FIELD_IDS.name,
    label: 'YOUR NAME',
    placeholder: 'Alex Rivera',
    autoComplete: 'name',
    inputType: 'text',
    maxLength: CONTACT_FIELD_LIMITS.nameMax,
    required: true,
  },
  {
    field: 'email',
    id: CONTACT_FIELD_IDS.email,
    label: 'EMAIL ADDRESS',
    placeholder: 'alex@studio.example',
    autoComplete: 'email',
    inputType: 'email',
    maxLength: CONTACT_FIELD_LIMITS.emailMax,
    required: true,
  },
  {
    field: 'organizationUrl',
    id: CONTACT_FIELD_IDS.organizationUrl,
    label: 'ORGANIZATION OR LINK (OPTIONAL)',
    placeholder: 'https://',
    autoComplete: 'organization',
    inputType: 'text',
    maxLength: CONTACT_FIELD_LIMITS.organizationUrlMax,
    required: false,
  },
  {
    field: 'message',
    id: CONTACT_FIELD_IDS.message,
    label: 'TELL ME ABOUT YOUR PROJECT OR ROLE',
    placeholder: 'Timeline, scope, or just say hi...',
    maxLength: CONTACT_FIELD_LIMITS.messageMax,
    multiline: true,
    required: true,
  },
];
