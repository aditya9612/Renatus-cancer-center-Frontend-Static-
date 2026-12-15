import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface ButtonShimmerProps {
  children: ReactNode;
  className?: string;
}

export function ButtonShimmer({ children, className }: ButtonShimmerProps) {
  return <span className={cn('btn-shimmer inline-flex items-center justify-center', className)}>{children}</span>;
}
