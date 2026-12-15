import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { RENATUS_TOKENS } from '@/config/designTokens';

export type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'scale';

interface RevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  yOffset?: number;
  distance?: number;
  duration?: number;
  className?: string;
}

export function Reveal({
  children,
  direction = 'up',
  delay = 0,
  yOffset = 22,
  distance,
  duration = 0.58,
  className,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const offset = distance ?? yOffset;

  const initialState =
    direction === 'left'
      ? { opacity: 0, x: -offset, y: 0, scale: 1 }
      : direction === 'right'
        ? { opacity: 0, x: offset, y: 0, scale: 1 }
        : direction === 'down'
          ? { opacity: 0, x: 0, y: -offset, scale: 1 }
          : direction === 'scale'
            ? { opacity: 0, x: 0, y: 0, scale: 0.94 }
            : { opacity: 0, x: 0, y: offset, scale: 1 };

  return (
    <motion.div
      initial={initialState}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration,
        delay,
        ease: [...RENATUS_TOKENS.motion.easingTuple],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
