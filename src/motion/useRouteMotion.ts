import { useEffect, type RefObject } from 'react';
import {
  EDITORIAL_MOTION_CONFIG,
  computeCappedStagger,
  getEditorialMotionSelector,
  shouldEnableEditorialMotion,
} from './editorialMotion';
import { loadGsapRuntime, type GsapRuntime } from './gsapRuntime';
import { useIsMounted } from './useIsMounted';
import { useReducedMotion } from './useReducedMotion';

/**
 * Registers restrained, route-scoped GSAP editorial choreography inside a container
 * and reverts all inline styles cleanly on route change, unmount, or reduced motion.
 */
export function useRouteMotion(
  containerRef: RefObject<HTMLElement | null>,
  pathname: string,
): void {
  const isMounted = useIsMounted();
  const prefersReducedMotion = useReducedMotion();
  const isEnabled = shouldEnableEditorialMotion({ isMounted, prefersReducedMotion });

  useEffect(() => {
    const container = containerRef.current;

    if (!isEnabled || !container) {
      return;
    }

    let isCancelled = false;
    let revertContext: (() => void) | undefined;

    void loadGsapRuntime().then((runtime) => {
      if (isCancelled || !runtime || !containerRef.current) {
        return;
      }

      const ctx = runtime.gsap.context(() => {
        animateHeroTargets(runtime, container);
        animateRevealTargets(runtime, container);
        animateStaggerGroups(runtime, container);
        animatePeekingMascots(runtime, container);
      }, container);

      runtime.ScrollTrigger.refresh();
      revertContext = () => ctx.revert();
    });

    return () => {
      isCancelled = true;
      revertContext?.();
    };
  }, [containerRef, isEnabled, pathname]);
}

function animateHeroTargets({ gsap }: GsapRuntime, container: HTMLElement): void {
  const targets = Array.from(
    container.querySelectorAll<HTMLElement>(getEditorialMotionSelector('hero')),
  );

  if (targets.length === 0) {
    return;
  }

  gsap.from(targets, {
    y: EDITORIAL_MOTION_CONFIG.heroOffsetPx,
    opacity: 0.01,
    duration: EDITORIAL_MOTION_CONFIG.heroDurationSec,
    ease: EDITORIAL_MOTION_CONFIG.ease,
    stagger: EDITORIAL_MOTION_CONFIG.staggerStepSec,
    clearProps: 'transform,opacity',
  });
}

function animateRevealTargets({ gsap }: GsapRuntime, container: HTMLElement): void {
  const targets = Array.from(
    container.querySelectorAll<HTMLElement>(getEditorialMotionSelector('reveal')),
  );

  for (const target of targets) {
    gsap.from(target, {
      y: EDITORIAL_MOTION_CONFIG.revealOffsetPx,
      opacity: 0.01,
      duration: EDITORIAL_MOTION_CONFIG.revealDurationSec,
      ease: EDITORIAL_MOTION_CONFIG.ease,
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: target,
        start: EDITORIAL_MOTION_CONFIG.scrollTriggerStart,
        once: true,
      },
    });
  }
}

function animateStaggerGroups({ gsap }: GsapRuntime, container: HTMLElement): void {
  const groups = Array.from(
    container.querySelectorAll<HTMLElement>(getEditorialMotionSelector('stagger')),
  );

  for (const group of groups) {
    const children = Array.from(group.children).filter(
      (child): child is HTMLElement => child instanceof HTMLElement,
    );

    if (children.length === 0) {
      continue;
    }

    children.forEach((child, index) => {
      gsap.from(child, {
        y: EDITORIAL_MOTION_CONFIG.revealOffsetPx,
        opacity: 0.01,
        duration: EDITORIAL_MOTION_CONFIG.revealDurationSec,
        delay: computeCappedStagger(index),
        ease: EDITORIAL_MOTION_CONFIG.ease,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: group,
          start: EDITORIAL_MOTION_CONFIG.scrollTriggerStart,
          once: true,
        },
      });
    });
  }
}

function animatePeekingMascots({ gsap }: GsapRuntime, container: HTMLElement): void {
  const targets = Array.from(
    container.querySelectorAll<HTMLElement>(getEditorialMotionSelector('parallax-peeking')),
  );

  for (const target of targets) {
    const trigger = target.closest('section') ?? target;

    gsap.fromTo(
      target,
      { yPercent: EDITORIAL_MOTION_CONFIG.peekingStartYPercent },
      {
        yPercent: 0,
        ease: 'none',
        scrollTrigger: {
          trigger,
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: EDITORIAL_MOTION_CONFIG.peekingScrubSec,
        },
      },
    );
  }
}
