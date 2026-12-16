import type { ReactNode } from 'react';
import type { BreadcrumbItem } from '@/components/common/Breadcrumbs';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  badge?: ReactNode;
}

export function PageHero({ eyebrow, title, description, breadcrumbs, badge }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-navy-deep via-navy to-[#133353] pb-14 pt-28 text-white sm:pb-20 sm:pt-34">
      {/* Subtle architectural hairline accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 border-l border-white/[0.06] bg-gradient-to-l from-teal/[0.08] to-transparent lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-60"
        style={{
          background:
            'radial-gradient(circle, rgba(22, 124, 128, 0.22) 0%, rgba(198, 165, 107, 0.08) 45%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} light className="renatus-fade-enter mb-7" />

        <div className="max-w-3xl">
          <div className="renatus-hero-enter mb-3.5 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold sm:text-xs">
              <span className="h-px w-7 bg-gold/80" aria-hidden="true" />
              <span>{eyebrow}</span>
            </span>
            {badge}
          </div>

          <h1 className="renatus-hero-enter-delay-1 font-serif text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-white">
            {title}
          </h1>
          <p className="renatus-hero-enter-delay-2 mt-5 max-w-2xl text-[15px] leading-[1.72] text-white/82 sm:text-lg">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
