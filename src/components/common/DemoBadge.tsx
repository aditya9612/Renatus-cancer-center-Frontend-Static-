import { Info } from 'lucide-react';
import { cn } from '@/utils/cn';

interface DemoBadgeProps {
  label?: string;
  variant?: 'subtle' | 'navy' | 'overlay';
  className?: string;
}

export function DemoBadge({
  label = 'Illustrative Demo Content',
  variant = 'subtle',
  className,
}: DemoBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium tracking-wide',
        variant === 'subtle' && 'border border-gold/40 bg-gold/10 text-navy',
        variant === 'navy' && 'border border-white/15 bg-white/10 text-white/90',
        variant === 'overlay' && 'bg-navy/80 text-white backdrop-blur-sm',
        className,
      )}
    >
      <Info className="h-3 w-3 text-gold" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
