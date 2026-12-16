import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface UseInViewOptions {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}

/**
 * Observes element entrance into the viewport using native `IntersectionObserver`.
 * Falls back immediately to `true` when reduced motion is enabled or when the API is unavailable.
 */
export function useInView<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.08,
  rootMargin = '0px 0px -24px 0px',
  once = true,
}: UseInViewOptions = {}) {
  const ref = useRef<T | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const supportsObserver =
    typeof window !== 'undefined' && typeof IntersectionObserver !== 'undefined';

  const [inView, setInView] = useState<boolean>(() => prefersReducedMotion || !supportsObserver);

  useEffect(() => {
    if (prefersReducedMotion || !supportsObserver) {
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            if (once) {
              observer.disconnect();
            }
          } else if (!once) {
            setInView(false);
          }
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReducedMotion, supportsObserver, threshold, rootMargin, once]);

  return { ref, inView: prefersReducedMotion || !supportsObserver ? true : inView };
}
