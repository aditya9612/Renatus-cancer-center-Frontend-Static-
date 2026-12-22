import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';

export type RenatusLogoSurface = 'light' | 'dark-header' | 'footer-dark';

interface RenatusLogoProps {
  surface?: RenatusLogoSurface;
  variant?: 'dark-text' | 'light-text';
  compact?: boolean;
  className?: string;
}

export function RenatusLogo({
  surface,
  variant = 'dark-text',
  compact = false,
  className,
}: RenatusLogoProps) {
  const resolvedSurface: RenatusLogoSurface =
    surface ?? (variant === 'light-text' ? 'dark-header' : 'light');

  const isDarkHeader = resolvedSurface === 'dark-header';
  const isFooterDark = resolvedSurface === 'footer-dark';

  return (
    <Link
      to="/"
      className={cn(
        'brand-logo group gap-2 rounded-xl focus-visible:outline-teal sm:gap-2.5',
        isDarkHeader &&
          'brand-logo--dark-header bg-white/95 px-2 py-[3px] shadow-sm ring-1 ring-white/50 hover:bg-white sm:px-2.5',
        isFooterDark &&
          'brand-logo--footer gap-3 bg-white px-3.5 py-2 shadow-sm ring-1 ring-white/15 hover:bg-soft-white',
        className,
      )}
      aria-label="Renatus Cancer Centre — Home"
    >
      <span className="brand-logo-mark transition-transform duration-300 ease-out group-hover:scale-[1.03]">
        <picture className="block h-full w-full">
          <source srcSet="/logo/renatus-logo.avif" type="image/avif" />
          <source srcSet="/logo/renatus-logo.webp" type="image/webp" />
          <img
            src="/logo/renatus-logo.png"
            alt="Renatus Cancer Centre"
            width={256}
            height={256}
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </picture>
      </span>

      {isFooterDark && (
        <span aria-hidden="true" className="h-8 w-px shrink-0 bg-border-subtle" />
      )}

      <span aria-hidden="true" className="flex min-w-0 flex-col justify-center leading-none">
        <span
          className={cn(
            'truncate font-serif font-semibold tracking-tight text-navy',
            isFooterDark
              ? 'text-[18px] sm:text-[19px]'
              : 'text-[15px] sm:text-[17px] lg:text-[18px]',
          )}
        >
          Renatus
        </span>
        {!compact && (
          <span
            className={cn(
              'mt-0.5 truncate font-semibold uppercase text-teal',
              isFooterDark
                ? 'text-[10.5px] tracking-[0.15em]'
                : 'text-[9.5px] tracking-[0.11em] sm:text-[10.5px] sm:tracking-[0.15em]',
            )}
          >
            Cancer Centre
          </span>
        )}
      </span>
    </Link>
  );
}
