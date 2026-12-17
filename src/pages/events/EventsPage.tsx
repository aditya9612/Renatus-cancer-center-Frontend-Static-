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

  const useFeaturedLead = filteredEvents.length === 4 || filteredEvents.length === 1;
  const leadEvent = useFeaturedLead ? filteredEvents[0] : null;
  const gridEvents = useFeaturedLead ? filteredEvents.slice(1) : filteredEvents;

  return (
    <>
      <section className="relative overflow-hidden border-b border-border-subtle bg-gradient-to-b from-white via-[#F9FBFD] to-soft-white pb-10 pt-24 sm:pb-14 sm:pt-28 lg:pb-16 lg:pt-32">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Events & Activities' }]} className="mb-5" />

          <div className="max-w-3xl">
            <div className="renatus-hero-enter mb-3.5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-teal-dark">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span>{EVENTS_PAGE_COPY.eyebrow}</span>
            </div>

            <h1 className="renatus-hero-enter-delay-1 font-serif text-3xl font-semibold leading-[1.12] tracking-[-0.02em] text-navy sm:text-4xl lg:text-[46px]">
              {EVENTS_PAGE_COPY.heading}
            </h1>

            <p className="renatus-hero-enter-delay-2 mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base lg:text-[17px]">
              {EVENTS_PAGE_COPY.subtitle}
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-soft-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-center">
            <div
              className="flex flex-wrap gap-2"
              role="group"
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
                    aria-pressed={categoryFilter === category}
                    onClick={() => setCategoryFilter(category)}
                    className={cn(
                      'btn-press inline-flex min-h-[38px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium',
                      categoryFilter === category
                        ? 'bg-navy text-white shadow-sm'
                        : 'border border-border-subtle bg-white text-muted hover:border-teal/45 hover:text-navy',
                    )}
                  >
                    <span>{category}</span>
                    <span
                      className={cn(
                        'rounded-md px-1.5 py-0.5 text-[10px] tabular-nums',
                        categoryFilter === category
                          ? 'bg-white/15 text-white'
                          : 'bg-soft-neutral text-muted',
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-medium text-muted" aria-live="polite">
              Showing {filteredEvents.length}{' '}
              {filteredEvents.length === 1 ? 'initiative' : 'initiatives'}
            </p>
          </div>

          <div key={categoryFilter} className="renatus-filter-enter mt-8 space-y-6">
            {leadEvent && (
              <Reveal direction="up">
                <EventCard event={leadEvent} featured />
              </Reveal>
            )}

            {gridEvents.length > 0 && (
              <div
                className={cn(
                  'grid grid-cols-1 gap-6',
                  gridEvents.length >= 3
                    ? 'md:grid-cols-2 lg:grid-cols-3'
                    : 'lg:grid-cols-2 lg:gap-8',
                )}
              >
                {gridEvents.map((event, idx) => (
                  <Reveal key={event.id} direction="up" delay={idx * 65} className="h-full">
                    <EventCard event={event} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <AppointmentCtaSection />
    </>
  );
}
