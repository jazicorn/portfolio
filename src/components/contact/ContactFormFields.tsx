import {
  INQUIRY_OPTIONS,
  type ContactFormErrors,
  type ContactFormField,
  type ContactFormValues,
  type InquiryType,
} from '../../lib/contactForm';
import { CONTACT_TEXT_FIELDS, type ContactTextFieldConfig } from './contactFieldConfig';
import styles from './ContactForm.module.css';

export interface InquiryTypeFieldsetProps {
  readonly disabled: boolean;
  readonly selected: InquiryType;
  readonly onSelect: (inquiryType: InquiryType) => void;
}

export function InquiryTypeFieldset({ disabled, selected, onSelect }: InquiryTypeFieldsetProps) {
  return (
    <fieldset className={styles.fieldset} disabled={disabled}>
      <legend className={styles.legend}>INQUIRY TYPE</legend>
      <div className={styles.optionRow}>
        {INQUIRY_OPTIONS.map((option) => (
          <label className={styles.option} key={option.id}>
            <input
              checked={selected === option.id}
              className={styles.optionInput}
              name="inquiryType"
              onChange={() => onSelect(option.id)}
              type="radio"
              value={option.id}
            />
            <span aria-hidden="true" className={styles.optionDot} />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export interface ContactTextFieldsProps {
  readonly disabled: boolean;
  readonly errors: ContactFormErrors;
  readonly values: ContactFormValues;
  readonly onChange: (field: ContactFormField, value: string) => void;
}

export function ContactTextFields({ disabled, errors, values, onChange }: ContactTextFieldsProps) {
  return (
    <>
      {CONTACT_TEXT_FIELDS.map((config) => (
        <ContactTextField
          config={config}
          disabled={disabled}
          error={errors[config.field]}
          key={config.field}
          onChange={onChange}
          value={values[config.field]}
        />
      ))}
    </>
  );
}

interface ContactTextFieldProps {
  readonly config: ContactTextFieldConfig;
  readonly disabled: boolean;
  readonly error?: string;
  readonly value: string;
  readonly onChange: (field: ContactFormField, value: string) => void;
}

function ContactTextField({ config, disabled, error, onChange, value }: ContactTextFieldProps) {
  const errorId = `${config.id}-error`;
  const describedBy = error ? errorId : undefined;

  return (
    <div className={error ? styles.fieldBlockError : styles.fieldBlock}>
      <div className={styles.labelRow}>
        <label className={styles.label} htmlFor={config.id}>
          {config.label}
        </label>
        <span aria-hidden="true" className={styles.focusBadge}>
          ACTIVE FOCUS
        </span>
      </div>

      {config.multiline ? (
        <textarea
          aria-describedby={describedBy}
          aria-invalid={Boolean(error)}
          className={styles.textarea}
          disabled={disabled}
          id={config.id}
          maxLength={config.maxLength}
          name={config.field}
          onChange={(event) => onChange(config.field, event.target.value)}
          placeholder={config.placeholder}
          required={config.required}
          rows={4}
          value={value}
        />
      ) : (
        <input
          aria-describedby={describedBy}
          aria-invalid={Boolean(error)}
          autoComplete={config.autoComplete}
          className={styles.input}
          disabled={disabled}
          id={config.id}
          maxLength={config.maxLength}
          name={config.field}
          onChange={(event) => onChange(config.field, event.target.value)}
          placeholder={config.placeholder}
          required={config.required}
          type={config.inputType}
          value={value}
        />
      )}

      {error ? (
        <p className={styles.errorText} id={errorId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
