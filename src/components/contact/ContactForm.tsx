import { useState, type FormEvent, type KeyboardEvent } from 'react';
import { SITE_CONTACT } from '../../config/site';
import {
  CONTACT_FIELD_LIMITS,
  hasContactFormErrors,
  INITIAL_CONTACT_VALUES,
  INQUIRY_OPTIONS,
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
 * honeypot guard, inline validation, and Cmd+Enter submit.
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
  };

  const submitCurrentValues = async () => {
    if (isSubmitting) {
      return;
    }

    const validationErrors = validateContactForm(values);

    if (hasContactFormErrors(validationErrors)) {
      setErrors(validationErrors);
      setServerError(null);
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
    <form className={styles.form} noValidate onKeyDown={handleFormKeyDown} onSubmit={handleSubmit}>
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

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>INQUIRY TYPE</legend>
        <div className={styles.optionRow} role="radiogroup">
          {INQUIRY_OPTIONS.map((option) => {
            const isSelected = values.inquiryType === option.id;

            return (
              <button
                aria-checked={isSelected}
                className={isSelected ? styles.optionButtonActive : styles.optionButton}
                key={option.id}
                onClick={() => handleSelectInquiry(option.id)}
                role="radio"
                type="button"
              >
                <span
                  aria-hidden="true"
                  className={isSelected ? styles.optionDotActive : styles.optionDot}
                >
                  {isSelected ? '●' : '○'}
                </span>
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className={errors.name ? styles.fieldBlockError : styles.fieldBlock}>
        <div className={styles.labelRow}>
          <label className={styles.label} htmlFor="contact-name">
            YOUR NAME
          </label>
          <span aria-hidden="true" className={styles.focusBadge}>
            ACTIVE FOCUS
          </span>
        </div>
        <input
          aria-describedby={errors.name ? 'contact-name-error' : undefined}
          aria-invalid={Boolean(errors.name)}
          autoComplete="name"
          className={styles.input}
          id="contact-name"
          maxLength={CONTACT_FIELD_LIMITS.nameMax}
          name="name"
          onChange={(event) => updateField('name', event.target.value)}
          placeholder="Alex Rivera"
          required
          type="text"
          value={values.name}
        />
        {errors.name ? (
          <p className={styles.errorText} id="contact-name-error" role="alert">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className={errors.email ? styles.fieldBlockError : styles.fieldBlock}>
        <div className={styles.labelRow}>
          <label className={styles.label} htmlFor="contact-email">
            EMAIL ADDRESS
          </label>
          <span aria-hidden="true" className={styles.focusBadge}>
            ACTIVE FOCUS
          </span>
        </div>
        <input
          aria-describedby={errors.email ? 'contact-email-error' : undefined}
          aria-invalid={Boolean(errors.email)}
          autoComplete="email"
          className={styles.input}
          id="contact-email"
          maxLength={CONTACT_FIELD_LIMITS.emailMax}
          name="email"
          onChange={(event) => updateField('email', event.target.value)}
          placeholder="alex@studio.example"
          required
          type="email"
          value={values.email}
        />
        {errors.email ? (
          <p className={styles.errorText} id="contact-email-error" role="alert">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div className={errors.organizationUrl ? styles.fieldBlockError : styles.fieldBlock}>
        <div className={styles.labelRow}>
          <label className={styles.label} htmlFor="contact-org">
            ORGANIZATION OR LINK (OPTIONAL)
          </label>
          <span aria-hidden="true" className={styles.focusBadge}>
            ACTIVE FOCUS
          </span>
        </div>
        <input
          aria-describedby={errors.organizationUrl ? 'contact-org-error' : undefined}
          aria-invalid={Boolean(errors.organizationUrl)}
          autoComplete="organization"
          className={styles.input}
          id="contact-org"
          maxLength={CONTACT_FIELD_LIMITS.organizationUrlMax}
          name="organizationUrl"
          onChange={(event) => updateField('organizationUrl', event.target.value)}
          placeholder="https://"
          type="text"
          value={values.organizationUrl}
        />
        {errors.organizationUrl ? (
          <p className={styles.errorText} id="contact-org-error" role="alert">
            {errors.organizationUrl}
          </p>
        ) : null}
      </div>

      <div className={errors.message ? styles.fieldBlockError : styles.fieldBlock}>
        <div className={styles.labelRow}>
          <label className={styles.label} htmlFor="contact-message">
            TELL ME ABOUT YOUR PROJECT OR ROLE
          </label>
          <span aria-hidden="true" className={styles.focusBadge}>
            ACTIVE FOCUS
          </span>
        </div>
        <textarea
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          aria-invalid={Boolean(errors.message)}
          className={styles.textarea}
          id="contact-message"
          maxLength={CONTACT_FIELD_LIMITS.messageMax}
          name="message"
          onChange={(event) => updateField('message', event.target.value)}
          placeholder="Timeline, scope, or just say hi..."
          required
          rows={4}
          value={values.message}
        />
        {errors.message ? (
          <p className={styles.errorText} id="contact-message-error" role="alert">
            {errors.message}
          </p>
        ) : null}
      </div>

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

        <p className={styles.submitMeta}>NO TRACKERS · DIRECT TO INBOX · [ ⌘↵ TO SEND ]</p>
      </div>
    </form>
  );
}
