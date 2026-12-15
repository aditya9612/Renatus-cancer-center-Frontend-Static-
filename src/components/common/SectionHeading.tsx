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
            'mb-3 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em]',
            light ? 'text-gold' : 'text-teal',
          )}
        >
          <span className={cn('h-px w-6', light ? 'bg-gold/70' : 'bg-gold')} aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        id={headingId}
        className={cn(
          'font-serif text-3xl font-semibold leading-[1.2] sm:text-4xl lg:text-[42px]',
          light ? 'text-white' : 'text-navy',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-4 text-base leading-relaxed sm:text-[17px]',
            light ? 'text-white/80' : 'text-muted',
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
