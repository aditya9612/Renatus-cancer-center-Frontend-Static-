import { useCallback, useEffect, useRef, useState } from 'react';

export type LetterboxPhase = 'idle' | 'active' | 'complete';

interface UseLetterboxRevealOptions {
  /** IntersectionObserver visibility threshold (0..1). */
  threshold?: number;
  /** IntersectionObserver rootMargin. */
  rootMargin?: string;
  /** Maximum ms to wait for lazy image decoding after entering viewport before revealing anyway. */
  imageWaitFallbackMs?: number;
  /** Safety timeout (ms) after becoming active to transition cleanly to 'complete'. */
  completeFallbackMs?: number;
}

function getInitialReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getInitialInView(): boolean {
  if (typeof window === 'undefined') return false;
  if (getInitialReducedMotion()) return true;
  return typeof IntersectionObserver === 'undefined';
}

/**
 * Coordinates IntersectionObserver viewport detection, lazy image load readiness,
 * reduced-motion preferences, and clean observer/timer teardown for ServiceCard
 * letterbox slideshow reveals.
 */
export function useLetterboxReveal({
  threshold = 0.08,
  rootMargin = '0px 0px -24px 0px',
  imageWaitFallbackMs = 260,
  completeFallbackMs = 1550,
}: UseLetterboxRevealOptions = {}) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(
    getInitialReducedMotion,
  );
  const [isInView, setIsInView] = useState<boolean>(getInitialInView);
  const [imageReady, setImageReady] = useState<boolean>(false);
  const [waitExpired, setWaitExpired] = useState<boolean>(false);
  const [animationDone, setAnimationDone] = useState<boolean>(getInitialReducedMotion);

  // Subscribe to prefers-reduced-motion changes and clean up listener on unmount
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
      if (event.matches) {
        setIsInView(true);
        setAnimationDone(true);
      }
    };

    mq.addEventListener('change', handleChange);
    return () => {
      mq.removeEventListener('change', handleChange);
    };
  }, []);

  // Observe card entrance into viewport once, disconnecting cleanly on trigger or unmount
  useEffect(() => {
    if (prefersReducedMotion || isInView) return;

    const target = containerRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.intersectionRatio > 0) {
            setIsInView(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(target);
    return () => {
      observer.disconnect();
    };
  }, [prefersReducedMotion, isInView, threshold, rootMargin]);

  // Brief grace window so cached/fast lazy images decode before the letterbox curtain opens,
  // while guaranteeing text and media never stay hidden on slow connections.
  useEffect(() => {
    if (prefersReducedMotion || !isInView || imageReady || waitExpired) return;

    const timer = window.setTimeout(() => {
      setWaitExpired(true);
    }, imageWaitFallbackMs);

    return () => {
      window.clearTimeout(timer);
    };
  }, [prefersReducedMotion, isInView, imageReady, waitExpired, imageWaitFallbackMs]);

  const shouldRunAnimation = !prefersReducedMotion && isInView && (imageReady || waitExpired);

  // Safety fallback so phase always settles to 'complete' and releases will-change / overlay bars
  useEffect(() => {
    if (!shouldRunAnimation || animationDone) return;

    const timer = window.setTimeout(() => {
      setAnimationDone(true);
    }, completeFallbackMs);

    return () => {
      window.clearTimeout(timer);
    };
  }, [shouldRunAnimation, animationDone, completeFallbackMs]);

  const markImageReady = useCallback(() => {
    setImageReady(true);
  }, []);

  const markAnimationComplete = useCallback(() => {
    setAnimationDone(true);
  }, []);

  const phase: LetterboxPhase = prefersReducedMotion || animationDone
    ? 'complete'
    : shouldRunAnimation
      ? 'active'
      : 'idle';

  return {
    containerRef,
    phase,
    prefersReducedMotion,
    markImageReady,
    markAnimationComplete,
  };
}
