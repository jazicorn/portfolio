import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

const DEFAULT_FEEDBACK_DURATION_MS = 2500;

export interface CopyEmailController {
  readonly isCopied: boolean;
  readonly hasFailed: boolean;
  readonly message: string;
  readonly copyEmail: () => void;
}

/**
 * Copies an email address to the browser clipboard with bounded confirmation feedback state.
 */
export function useCopyEmail(
  email: string,
  feedbackDurationMs: number = DEFAULT_FEEDBACK_DURATION_MS,
): CopyEmailController {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timerRef = useRef<number | null>(null);
  const attempt = useRef(0);

  const copyEmail = useCallback(async () => {
    const current = ++attempt.current;
    let copied = false;

    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch {
      // A denied clipboard must offer the same manual alternative as a missing API.
      copied = false;
    }

    if (current !== attempt.current) return;
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setStatus(copied ? 'copied' : 'failed');
    timerRef.current = window.setTimeout(() => setStatus('idle'), feedbackDurationMs);
  }, [email, feedbackDurationMs]);

  useEffect(() => {
    return () => {
      attempt.current++;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const isCopied = status === 'copied';
  const hasFailed = status === 'failed';
  let message = '';
  if (isCopied) message = `Copied ${email} to clipboard.`;
  if (hasFailed) message = `Copy failed. Please copy ${email} manually.`;
  return useMemo(
    () => ({ isCopied, hasFailed, message, copyEmail }),
    [isCopied, hasFailed, message, copyEmail],
  );
}
