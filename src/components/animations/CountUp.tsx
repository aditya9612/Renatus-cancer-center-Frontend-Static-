import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { ANIMATION_CONFIG } from '@/config/animationConfig';

interface CountUpProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

export function CountUp({
  end,
  suffix = '',
  prefix = '',
  duration = ANIMATION_CONFIG.countUp.defaultDurationMs,
  className,
}: CountUpProps) {
  const prefersReducedMotion = useReducedMotion();
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const el = ref.current;
    if (!el) return;

    let rafId = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const startTime = performance.now();

          const tick = (now: number) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(eased * end));
            if (progress < 1) {
              rafId = window.requestAnimationFrame(tick);
            }
          };

          rafId = window.requestAnimationFrame(tick);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [end, duration, prefersReducedMotion]);

  const displayValue = prefersReducedMotion ? end : value;

  return (
    <span ref={ref} className={className}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}
