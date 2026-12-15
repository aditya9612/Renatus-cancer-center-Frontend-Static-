import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface FloatingKPIProps {
  icon: ReactNode;
  title: string;
  subtitle: string;
  iconBgClassName?: string;
  motionVariant?: 'slow' | 'reverse' | 'static';
  className?: string;
}

export function FloatingKPI({
  icon,
  title,
  subtitle,
  iconBgClassName = 'bg-gradient-to-br from-navy to-teal',
  motionVariant = 'slow',
  className,
}: FloatingKPIProps) {
  const motionClass =
    motionVariant === 'static'
      ? ''
      : motionVariant === 'reverse'
        ? 'renatus-floating-kpi-reverse'
        : 'renatus-floating-kpi';

  return (
    <div
      className={cn(
        'flex items-center gap-2.5 rounded-xl border border-white/80 bg-white/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md',
        motionClass,
        className,
      )}
    >
      <div
        className={cn(
          'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white shadow-sm',
          iconBgClassName,
        )}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className="truncate text-xs font-semibold text-navy">{title}</p>
        <p className="truncate text-[11px] text-muted">{subtitle}</p>
      </div>
    </div>
  );
}
