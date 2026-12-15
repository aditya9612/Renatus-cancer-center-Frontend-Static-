import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export interface MarqueeItem {
  id: string;
  icon: ReactNode;
  label: string;
}

interface MarqueeProps {
  items: MarqueeItem[];
  ariaLabel?: string;
  className?: string;
}

export function Marquee({ items, ariaLabel = 'Highlights', className }: MarqueeProps) {
  const repeated = [...items, ...items];

  return (
    <div
      aria-label={ariaLabel}
      className={cn(
        'renatus-marquee-strip relative overflow-hidden border-y border-white/10 bg-navy-deep py-3.5 text-white/85',
        className,
      )}
    >
      <div className="renatus-marquee-track motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-2 motion-reduce:w-full">
        {repeated.map((item, idx) => {
          const isDuplicate = idx >= items.length;
          return (
            <div
              key={`${item.id}-${idx}`}
              aria-hidden={isDuplicate ? true : undefined}
              className={cn(
                'inline-flex shrink-0 items-center gap-2.5 px-6 text-xs font-medium tracking-[0.06em] uppercase sm:px-8',
                isDuplicate && 'motion-reduce:hidden',
              )}
            >
              <span className="text-gold">{item.icon}</span>
              <span className="whitespace-nowrap text-white/90">{item.label}</span>
              <span className="ml-4 h-1 w-1 rounded-full bg-teal/70" aria-hidden="true" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
