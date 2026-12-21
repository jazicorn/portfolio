import { describe, expect, it } from 'vite-plus/test';
import {
  CONTACT_FIELD_LIMITS,
  createContactSubmission,
  extractFirstName,
  formatChannelDisplayUrl,
  getFirstErrorField,
  hasContactFormErrors,
  INITIAL_CONTACT_VALUES,
  validateContactForm,
} from './contactForm';

describe('validateContactForm', () => {
  it('accepts valid values with either a plain organization name or https URL', () => {
    const withOrgName = validateContactForm({
      inquiryType: 'project',
      name: 'Alex Rivera',
      email: 'alex@studio.example',
      organizationUrl: 'Studio North',
      message: 'Looking for help on a Q2 interactive system.',
    });

    const withHttpsUrl = validateContactForm({
      inquiryType: 'role',
      name: 'Alex Rivera',
      email: 'alex@studio.example',
      organizationUrl: 'https://studio.example/team',
      message: 'Interested in discussing a staff role.',
    });

    expect(hasContactFormErrors(withOrgName)).toBe(false);
    expect(hasContactFormErrors(withHttpsUrl)).toBe(false);
  });

  it('reports required fields, malformed emails, and unsafe URL schemes', () => {
    const emptyErrors = validateContactForm(INITIAL_CONTACT_VALUES);
    expect(Object.keys(emptyErrors)).toEqual(['name', 'email', 'message']);

    const invalidErrors = validateContactForm({
      inquiryType: 'hello',
      name: 'Alex',
      email: 'not-an-email',
      organizationUrl: 'javascript:alert(1)',
      message: 'Hello!',
    });

    expect(invalidErrors.email).toBeDefined();
    expect(invalidErrors.organizationUrl).toBeDefined();
    expect(invalidErrors.name).toBeUndefined();
    expect(invalidErrors.message).toBeUndefined();
  });

  it('rejects non-https schemes in organizationUrl', () => {
    const errors = validateContactForm({
      inquiryType: 'collaboration',
      name: 'Alex',
      email: 'alex@studio.example',
      organizationUrl: 'http://insecure.example',
      message: 'Collaboration idea.',
    });

    expect(errors.organizationUrl).toBeDefined();
  });
  it('rejects oversized inputs exceeding field length limits', () => {
    const errors = validateContactForm({
      inquiryType: 'project',
      name: 'a'.repeat(CONTACT_FIELD_LIMITS.nameMax + 1),
      email: 'alex@studio.example',
      organizationUrl: 'o'.repeat(CONTACT_FIELD_LIMITS.organizationUrlMax + 1),
      message: 'm'.repeat(CONTACT_FIELD_LIMITS.messageMax + 1),
    });

    expect(errors.name).toBeDefined();
    expect(errors.organizationUrl).toBeDefined();
    expect(errors.message).toBeDefined();
  });
});

describe('getFirstErrorField', () => {
  it('returns the first invalid field in visual order or null when valid', () => {
    expect(getFirstErrorField({})).toBeNull();
    expect(getFirstErrorField({ message: 'Required.', email: 'Invalid.' })).toBe('email');
    expect(getFirstErrorField({ message: 'Required.' })).toBe('message');
  });
});

describe('contact formatting helpers', () => {
  it('extracts first names cleanly and handles blank input', () => {
    expect(extractFirstName('  Alex Rivera  ')).toBe('Alex');
    expect(extractFirstName('Jasmine')).toBe('Jasmine');
    expect(extractFirstName('   ')).toBe('there');
  });

  it('normalizes trimmed submission payloads', () => {
    const submission = createContactSubmission({
      inquiryType: 'role',
      name: '  Alex Rivera ',
      email: ' alex@studio.example ',
      organizationUrl: ' https://studio.example ',
      message: '  Let us talk. ',
    });

    expect(submission).toEqual({
      inquiryType: 'role',
      name: 'Alex Rivera',
      firstName: 'Alex',
      email: 'alex@studio.example',
      organizationUrl: 'https://studio.example',
      message: 'Let us talk.',
    });
  });

  it('formats channel URLs without protocol, www, or trailing slashes', () => {
    expect(formatChannelDisplayUrl('https://www.github.example/jazicorn/')).toBe(
      'github.example/jazicorn',
    );
    expect(formatChannelDisplayUrl('https://linkedin.example/in/jazicorn')).toBe(
      'linkedin.example/in/jazicorn',
    );
  });
});
