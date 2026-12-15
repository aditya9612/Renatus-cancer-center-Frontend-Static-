import { useReducedMotion } from 'framer-motion';
import type { CSSProperties, HTMLAttributes, MouseEvent, ReactNode } from 'react';
import { useRef } from 'react';
import { ANIMATION_CONFIG } from '@/config/animationConfig';
import { cn } from '@/utils/cn';

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  spotlightColor?: string;
  enableTilt?: boolean;
  maxTilt?: number;
  children: ReactNode;
}

export function SpotlightCard({
  spotlightColor = ANIMATION_CONFIG.spotlight.defaultColor,
  enableTilt = false,
  maxTilt = ANIMATION_CONFIG.spotlight.maxTiltDeg,
  className,
  style,
  children,
  onMouseMove,
  onMouseLeave,
  ...rest
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    onMouseMove?.(e);
    if (prefersReducedMotion || typeof window === 'undefined') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    el.style.setProperty('--mouse-x', `${x}px`);
    el.style.setProperty('--mouse-y', `${y}px`);

    if (enableTilt && rect.width > 0 && rect.height > 0) {
      const px = (x / rect.width - 0.5) * 2;
      const py = (y / rect.height - 0.5) * 2;
      el.style.transform = `perspective(920px) rotateX(${(-py * maxTilt).toFixed(2)}deg) rotateY(${(px * maxTilt).toFixed(2)}deg) translateY(-4px)`;
    }
  };

  const handleMouseLeave = (e: MouseEvent<HTMLDivElement>) => {
    onMouseLeave?.(e);
    const el = cardRef.current;
    if (el && enableTilt) {
      el.style.transform = '';
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn('renatus-spotlight-card', className)}
      style={
        {
          '--spotlight-color': spotlightColor,
          ...style,
        } as CSSProperties
      }
      {...rest}
    >
      {children}
    </div>
  );
}
