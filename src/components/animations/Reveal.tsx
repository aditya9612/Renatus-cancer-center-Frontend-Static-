import type { CSSProperties, ReactNode } from 'react';
import { useInView } from '@/hooks/useInView';
import { cn } from '@/utils/cn';

export type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'scale' | 'curtain' | 'none';

interface RevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  className?: string;
  as?: 'div' | 'article' | 'li' | 'figure';
}

/**
 * Editorial scroll-reveal wrapper powered by native IntersectionObserver and
 * compositor-only CSS transforms. Automatically bypasses motion under reduced-motion.
 */
export function Reveal({
  children,
  direction = 'up',
  delay = 0,
  className,
  as: Component = 'div',
}: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>();

  const style: CSSProperties | undefined =
    delay > 0 ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined;

  return (
    <Component
      ref={ref as never}
      data-direction={direction}
      data-visible={inView ? 'true' : 'false'}
      style={style}
      className={cn(direction !== 'none' && 'renatus-reveal', className)}
    >
      {children}
    </Component>
  );
}
