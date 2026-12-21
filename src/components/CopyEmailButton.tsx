import { SITE_CONTACT } from '../config/site';
import { useCopyEmail } from '../lib/useCopyEmail';

interface CopyEmailButtonProps {
  readonly className?: string;
  readonly label?: string;
}

/** Keep the action name stable while announcing the outcome beside the email address. */
export function CopyEmailButton({ className, label = '[ COPY EMAIL ]' }: CopyEmailButtonProps) {
  const { copyEmail, hasFailed, isCopied, message } = useCopyEmail(SITE_CONTACT.email);
  let text = label;
  if (isCopied) text = '[ COPIED ✓ ]';
  if (hasFailed) text = '[ FAILED ]';

  return (
    <>
      <button aria-label="Copy email" className={className} onClick={copyEmail} type="button">
        {text}
      </button>
      <span className="srOnly" role="status">
        {message}
      </span>
    </>
  );
}
