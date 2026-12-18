import { useCallback, useEffect, useRef, useState } from 'react';

const DEFAULT_FEEDBACK_DURATION_MS = 2500;

export interface CopyEmailController {
  readonly isCopied: boolean;
  readonly copyEmail: () => void;
}

/**
 * Copies an email address to the browser clipboard with bounded confirmation feedback state.
 */
export function useCopyEmail(
  email: string,
  feedbackDurationMs: number = DEFAULT_FEEDBACK_DURATION_MS,
): CopyEmailController {
  const [isCopied, setIsCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  const copyEmail = useCallback(() => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) {
      return;
    }

    void navigator.clipboard
      .writeText(email)
      .then(() => {
        setIsCopied(true);
        if (timerRef.current !== null) {
          window.clearTimeout(timerRef.current);
        }
        timerRef.current = window.setTimeout(() => setIsCopied(false), feedbackDurationMs);
      })
      .catch((error: unknown) => {
        console.error('Failed to copy contact email to clipboard.', error);
      });
  }, [email, feedbackDurationMs]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return { isCopied, copyEmail };
}
