import type { ReactNode } from 'react';
import { PulseDot } from '@/components/animations/PulseDot';
import { Reveal } from '@/components/animations/Reveal';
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
    <section className="relative overflow-hidden bg-navy pb-16 pt-28 text-white sm:pb-20 sm:pt-32">
      {/* Subtle architectural line & breathing ambient glow */}
      <div
        aria-hidden="true"
        className="renatus-hero-orb pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full bg-teal/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="renatus-hero-orb pointer-events-none absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} light className="mb-6" />

        <Reveal direction="up" distance={16} className="max-w-3xl">
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              <PulseDot sizeClassName="h-1.5 w-1.5" colorClassName="bg-gold text-gold" />
              <span>{eyebrow}</span>
            </span>
            {badge}
          </div>

          <h1 className="font-serif text-3xl font-semibold leading-[1.15] text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
