import { useEffect, useState } from 'react';
import { useInView } from '@/hooks/useInView';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface AnimatedMetricProps {
  value: number;
  durationMs?: number;
  className?: string;
}

/**
 * Smoothly counts a verified numeric statistic from 0 to `value` once it enters
 * the viewport. Respects `prefers-reduced-motion` by displaying `value` immediately.
 */
export function AnimatedMetric({
  value,
  durationMs = 560,
  className,
}: AnimatedMetricProps) {
  const prefersReducedMotion = useReducedMotion();
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.2, rootMargin: '0px' });
  const [displayValue, setDisplayValue] = useState<number>(() =>
    prefersReducedMotion ? value : 0,
  );

  useEffect(() => {
    if (prefersReducedMotion || !inView) {
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setDisplayValue(value);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [value, durationMs, inView, prefersReducedMotion]);

  return (
    <span ref={ref} className={className}>
      {prefersReducedMotion ? value : displayValue}
    </span>
  );
}
