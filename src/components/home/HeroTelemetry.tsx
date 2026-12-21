import { useEffect, useRef, useState } from 'react';
import { formatCoordinateValue } from '../../lib/homeState';
import { useReducedMotion } from '../../motion/useReducedMotion';
import { useViewportIntersection } from '../../motion/useStagePlayback';
import styles from './HomeHero.module.css';

/** Keep pointer updates local to the visible coordinate readout. */
export function HeroTelemetry() {
  const readout = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);
  const [point, setPoint] = useState({ x: 0, y: 0 });
  const reduced = useReducedMotion();
  useViewportIntersection(readout, setVisible);

  useEffect(() => {
    if (!visible || reduced) return;
    let frame: number | undefined;
    let x = 0;
    let y = 0;

    const update = () => {
      frame = undefined;
      setPoint({ x, y });
    };
    const track = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      frame ??= window.requestAnimationFrame(update);
    };

    window.addEventListener('pointermove', track, { passive: true });
    return () => {
      window.removeEventListener('pointermove', track);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, [visible, reduced]);

  return (
    <span className={styles.hudCoords} ref={readout}>
      {`X: ${formatCoordinateValue(point.x)}  Y: ${formatCoordinateValue(point.y)}`}
    </span>
  );
}
