import { useEffect, useState } from 'react';
import { formatEasternTime } from './navigation';

const CLOCK_UPDATE_INTERVAL_MS = 30_000;

/**
 * Returns the formatted Eastern Time string on the client only to prevent SSR hydration drift.
 */
export function useEasternTime(enabled = true): string | null {
  const [timeLabel, setTimeLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const updateClock = () => {
      setTimeLabel(formatEasternTime(new Date()));
    };

    updateClock();
    const intervalId = window.setInterval(updateClock, CLOCK_UPDATE_INTERVAL_MS);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [enabled]);

  return timeLabel;
}
