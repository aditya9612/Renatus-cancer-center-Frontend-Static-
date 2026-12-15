import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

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

/**
 * Lightweight wrapper preserving layout semantics without shipping runtime
 * animation bundles in the critical path.
 */
export function Reveal({ children, className }: RevealProps) {
  return <div className={cn(className)}>{children}</div>;
}
