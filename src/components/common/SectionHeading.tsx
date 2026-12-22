import { cn } from '@/utils/cn';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
  headingId?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
  headingId,
  className,
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div className={cn(isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl', className)}>
      {eyebrow && (
        <div
          className={cn(
            'mb-3.5 inline-flex items-start gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] sm:text-xs',
            light ? 'text-gold' : 'text-teal-dark',
          )}
        >
          <span
            className={cn('mt-[0.55em] h-px w-7 shrink-0', light ? 'bg-gold/75' : 'bg-gold')}
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        id={headingId}
        className={cn(
          'text-fluid-section-h2 font-serif font-semibold leading-[1.15] tracking-[-0.018em]',
          light ? 'text-white' : 'text-navy',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'text-fluid-lead mt-3 max-w-[64ch] leading-[1.68]',
            isCentered && 'mx-auto',
            light ? 'text-white/82' : 'text-muted',
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
