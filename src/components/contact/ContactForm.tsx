import { useState, type FormEvent, type KeyboardEvent } from 'react';
import {
  createContactSubmission,
  hasContactFormErrors,
  INITIAL_CONTACT_VALUES,
  INQUIRY_OPTIONS,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormField,
  type ContactFormValues,
  type ContactSubmission,
  type InquiryType,
} from '../../lib/contactForm';
import styles from './ContactForm.module.css';

export interface ContactFormProps {
  readonly onSubmitSuccess: (submission: ContactSubmission) => void;
}

/**
 * Interactive Contact inquiry form matching Figma 02.3 — Contact Form with
 * inquiry type selector, Lilac Mist active-focus fields, inline validation, and Cmd+Enter submit.
 */
export function ContactForm({ onSubmitSuccess }: ContactFormProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_CONTACT_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});

  const updateField = (field: ContactFormField, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));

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

  const submitCurrentValues = () => {
    const validationErrors = validateContactForm(values);

    if (hasContactFormErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    onSubmitSuccess(createContactSubmission(values));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitCurrentValues();
  };

  const handleFormKeyDown = (event: KeyboardEvent<HTMLFormElement>) => {
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      event.preventDefault();
      submitCurrentValues();
    }
  };

  return (
    <form className={styles.form} noValidate onKeyDown={handleFormKeyDown} onSubmit={handleSubmit}>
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

      <div className={styles.submitRow}>
        <button className={styles.submitButton} type="submit">
          <span>SEND MESSAGE</span>
          <span aria-hidden="true">↗</span>
        </button>

        <p className={styles.submitMeta}>NO TRACKERS · DIRECT TO INBOX · [ ⌘↵ TO SEND ]</p>
      </div>
    </form>
  );
}
