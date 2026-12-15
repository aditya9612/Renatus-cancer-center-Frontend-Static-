import { useMemo, useState } from 'react';
import { Reveal } from '@/components/animations/Reveal';
import { EventCard } from '@/components/cards/EventCard';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { EVENT_CATEGORIES, EVENTS_PAGE_COPY, RENATUS_EVENTS } from '@/data/events';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { AppointmentCtaSection } from '@/pages/home/AppointmentCtaSection';
import type { EventItem } from '@/types';
import { cn } from '@/utils/cn';

export default function EventsPage() {
  useDocumentMeta({
    title: 'Events & Activities | Renatus Cancer Centre',
    description:
      "Advancing cancer awareness and community celebration at Renatus Cancer Centre, Pune — featuring National Cancer Survivors' Day 2026, medical education sessions, community awareness initiatives, and blood donation camps.",
    canonicalPath: '/events',
  });

  const [categoryFilter, setCategoryFilter] = useState<'All' | EventItem['category']>('All');

  const filteredEvents = useMemo(() => {
    if (categoryFilter === 'All') return RENATUS_EVENTS;
    return RENATUS_EVENTS.filter((event) => event.category === categoryFilter);
  }, [categoryFilter]);

  return (
    <>
      {/* Editorial Warm Off-White Header */}
      <section className="relative overflow-hidden border-b border-border-subtle bg-gradient-to-b from-white via-[#F9FBFD] to-soft-white pb-14 pt-28 sm:pb-18 sm:pt-32 lg:pb-20 lg:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-24 h-80 w-80 rounded-full bg-teal/8 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-gold/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Events & Activities' }]} className="mb-6" />

          <Reveal direction="up" distance={16} className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-teal">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span>{EVENTS_PAGE_COPY.eyebrow}</span>
            </div>

            <h1 className="font-serif text-4xl font-semibold leading-[1.12] tracking-[-0.02em] text-navy sm:text-5xl lg:text-[54px]">
              {EVENTS_PAGE_COPY.heading}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg lg:text-[19px]">
              {EVENTS_PAGE_COPY.subtitle}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Editorial Events Grid */}
      <section className="section-padding bg-soft-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="up" distance={12}>
            <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-center">
              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Filter events by category"
              >
                {EVENT_CATEGORIES.map((category) => {
                  const count =
                    category === 'All'
                      ? RENATUS_EVENTS.length
                      : RENATUS_EVENTS.filter((e) => e.category === category).length;

                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={categoryFilter === category}
                      onClick={() => setCategoryFilter(category)}
                      className={cn(
                        'inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all',
                        categoryFilter === category
                          ? 'bg-navy text-white shadow-sm'
                          : 'border border-border-subtle bg-white text-muted hover:border-teal/40 hover:text-navy',
                      )}
                    >
                      <span>{category}</span>
                      <span
                        className={cn(
                          'rounded-full px-1.5 py-0.5 text-[10px] tabular-nums',
                          categoryFilter === category
                            ? 'bg-white/15 text-white'
                            : 'bg-soft-white text-muted',
                        )}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="text-xs font-medium text-muted">
                Showing {filteredEvents.length}{' '}
                {filteredEvents.length === 1 ? 'initiative' : 'initiatives'}
              </p>
            </div>
          </Reveal>

          <div
            className={cn(
              'mt-10 grid grid-cols-1 gap-8',
              filteredEvents.length >= 3
                ? 'md:grid-cols-2 lg:grid-cols-3'
                : 'lg:grid-cols-2 lg:gap-10',
            )}
          >
            {filteredEvents.map((event, idx) => (
              <Reveal key={event.id} delay={idx * 0.08} className="h-full">
                <EventCard event={event} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AppointmentCtaSection />
    </>
  );
}
