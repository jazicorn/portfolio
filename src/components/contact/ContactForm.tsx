import { useState, type FormEvent, type KeyboardEvent } from 'react';
import { SITE_CONTACT } from '../../config/site';
import {
  getFirstErrorField,
  hasContactFormErrors,
  INITIAL_CONTACT_VALUES,
  validateContactForm,
  type ContactDeliveryMode,
  type ContactFormErrors,
  type ContactFormField,
  type ContactFormValues,
  type ContactSubmission,
  type InquiryType,
} from '../../lib/contactForm';
import { submitContactInquiry } from '../../server/contactSubmit';
import { CONTACT_TURNSTILE_ACTION } from '../../server/turnstile';
import { CONTACT_FIELD_IDS } from './contactFieldConfig';
import { ContactTextFields, InquiryTypeFieldset } from './ContactFormFields';
import { TurnstileWidget } from './TurnstileWidget';
import styles from './ContactForm.module.css';

const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY?.trim() ?? '';

export interface ContactSubmitSuccess {
  readonly submission: ContactSubmission;
  readonly deliveryMode: ContactDeliveryMode;
}

export interface ContactFormProps {
  readonly onSubmitSuccess: (result: ContactSubmitSuccess) => void;
}

/**
 * Interactive Contact inquiry form matching Figma 02.3 — Contact Form with
 * inquiry type selector, Lilac Mist active-focus fields, Turnstile verification,
 * honeypot guard, inline validation, and Cmd/Ctrl+Enter submit.
 */
export function ContactForm({ onSubmitSuccess }: ContactFormProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_CONTACT_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [honeypot, setHoneypot] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileResetCount, setTurnstileResetCount] = useState(0);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (field: ContactFormField, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setServerError(null);

    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSelectInquiry = (inquiryType: InquiryType) => {
    setValues((prev) => ({ ...prev, inquiryType }));
    setServerError(null);
  };

  const submitCurrentValues = async () => {
    if (isSubmitting) {
      return;
    }

    const validationErrors = validateContactForm(values);

    if (hasContactFormErrors(validationErrors)) {
      setErrors(validationErrors);
      setServerError(null);
      focusFirstInvalidField(validationErrors);
      return;
    }

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setServerError('Please complete the verification check before sending your message.');
      return;
    }

    setErrors({});
    setServerError(null);
    setIsSubmitting(true);

    try {
      const result = await submitContactInquiry({
        data: {
          ...values,
          turnstileToken,
          website: honeypot,
        },
      });

      if (result.ok) {
        onSubmitSuccess({ submission: result.submission, deliveryMode: result.mode });
        return;
      }

      if (result.fieldErrors) {
        setErrors(result.fieldErrors);
        focusFirstInvalidField(result.fieldErrors);
      }

      setServerError(result.message);
      setTurnstileResetCount((count) => count + 1);
    } catch (error) {
      console.error('Contact inquiry request failed.', error);
      setServerError(
        `Could not reach the contact service. Please email ${SITE_CONTACT.email} directly.`,
      );
      setTurnstileResetCount((count) => count + 1);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void submitCurrentValues();
  };

  const handleFormKeyDown = (event: KeyboardEvent<HTMLFormElement>) => {
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      event.preventDefault();
      void submitCurrentValues();
    }
  };

  return (
    <form
      aria-busy={isSubmitting}
      className={styles.form}
      noValidate
      onKeyDown={handleFormKeyDown}
      onSubmit={handleSubmit}
    >
      <div aria-hidden="true" className={styles.honeypot}>
        <label htmlFor="contact-website">Website</label>
        <input
          autoComplete="off"
          id="contact-website"
          name="website"
          onChange={(event) => setHoneypot(event.target.value)}
          tabIndex={-1}
          type="text"
          value={honeypot}
        />
      </div>

      <InquiryTypeFieldset
        disabled={isSubmitting}
        onSelect={handleSelectInquiry}
        selected={values.inquiryType}
      />

      <ContactTextFields
        disabled={isSubmitting}
        errors={errors}
        onChange={updateField}
        values={values}
      />

      {TURNSTILE_SITE_KEY ? (
        <TurnstileWidget
          action={CONTACT_TURNSTILE_ACTION}
          onTokenChange={setTurnstileToken}
          resetCounter={turnstileResetCount}
          siteKey={TURNSTILE_SITE_KEY}
        />
      ) : null}

      {serverError ? (
        <p className={styles.serverError} role="alert">
          {serverError}
        </p>
      ) : null}

      <div className={styles.submitRow}>
        <button className={styles.submitButton} disabled={isSubmitting} type="submit">
          <span>{isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}</span>
          <span aria-hidden="true">↗</span>
        </button>

        <p className={styles.submitMeta}>NO TRACKERS · DIRECT TO INBOX · [ ⌘/CTRL ↵ TO SEND ]</p>
      </div>
    </form>
  );
}

function focusFirstInvalidField(errors: ContactFormErrors): void {
  const field = getFirstErrorField(errors);

  if (!field) {
    return;
  }

  document.getElementById(CONTACT_FIELD_IDS[field])?.focus();
}
