import { useReducedMotion } from 'framer-motion';
import type { CSSProperties, MouseEvent, ReactNode } from 'react';
import { useRef } from 'react';
import { ANIMATION_CONFIG } from '@/config/animationConfig';
import { RENATUS_TOKENS } from '@/config/designTokens';

interface TiltFrameProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  maxTilt?: number;
  scaleOnHover?: number;
}

export function TiltFrame({
  children,
  className,
  style,
  maxTilt = ANIMATION_CONFIG.tiltFrame.defaultMaxTiltDeg,
  scaleOnHover = ANIMATION_CONFIG.tiltFrame.scaleOnHover,
}: TiltFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || typeof window === 'undefined') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const px = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const py = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    el.style.transform = `perspective(${ANIMATION_CONFIG.tiltFrame.perspectivePx}px) rotateX(${(-py * maxTilt).toFixed(2)}deg) rotateY(${(px * maxTilt).toFixed(2)}deg) scale(${scaleOnHover})`;
  };

  const onMouseLeave = () => {
    const el = frameRef.current;
    if (!el) return;
    el.style.transform = `perspective(${ANIMATION_CONFIG.tiltFrame.perspectivePx}px) rotateX(0deg) rotateY(0deg) scale(1)`;
  };

  return (
    <div
      ref={frameRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={className}
      style={{
        transition: `transform 300ms ${RENATUS_TOKENS.motion.easingCss}`,
        willChange: prefersReducedMotion ? undefined : 'transform',
        ...style,
      }}
    >
      {children}
    </div>
  );
}
