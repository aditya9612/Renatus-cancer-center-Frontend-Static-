import { ArrowRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { EventCard } from '@/components/cards/EventCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import { EVENT_CATEGORIES, EVENTS_PAGE_COPY, RENATUS_EVENTS } from '@/data/events';
import { useInView } from '@/hooks/useInView';
import type { EventItem } from '@/types';
import { cn } from '@/utils/cn';

export function EventsSection() {
  const [categoryFilter, setCategoryFilter] = useState<'All' | EventItem['category']>('All');
  const { ref: eventsRef, inView: eventsInView } = useInView<HTMLDivElement>();

  const visibleEvents = useMemo(() => {
    if (categoryFilter === 'All') return RENATUS_EVENTS;
    return RENATUS_EVENTS.filter((evt) => evt.category === categoryFilter);
  }, [categoryFilter]);

  const useFeaturedLead = visibleEvents.length === 4 || visibleEvents.length === 1;
  const leadEvent = useFeaturedLead ? visibleEvents[0] : null;
  const gridEvents = useFeaturedLead ? visibleEvents.slice(1) : visibleEvents;

  return (
    <section id="events-activities" aria-labelledby="home-events-heading" className="section-padding scroll-mt-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <div className="flex flex-col justify-between gap-6 border-b border-border-subtle pb-7 lg:flex-row lg:items-end">
            <SectionHeading
              headingId="home-events-heading"
              eyebrow="Community & Medical Education"
              title={EVENTS_PAGE_COPY.heading}
              description={EVENTS_PAGE_COPY.subtitle}
            />

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter recent events">
                {EVENT_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={categoryFilter === category}
                    onClick={() => setCategoryFilter(category)}
                    className={cn(
                      'btn-press min-h-[38px] rounded-lg px-4 py-2 text-xs font-medium',
                      categoryFilter === category
                        ? 'bg-navy text-white shadow-sm'
                        : 'border border-border-subtle bg-soft-white text-muted hover:border-teal/45 hover:text-navy',
                    )}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <Link
                to="/events"
                className="group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-teal-dark transition-colors hover:text-navy"
              >
                <span>All Events</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </Reveal>

        <div
          ref={eventsRef}
          data-direction="up"
          data-visible={eventsInView ? 'true' : 'false'}
          className="renatus-reveal mt-10"
        >
          <div key={categoryFilter} className="renatus-filter-enter space-y-8">
            {leadEvent && <EventCard event={leadEvent} featured />}

            {gridEvents.length > 0 && (
              <div
                className={cn(
                  'grid grid-cols-1 gap-8',
                  gridEvents.length >= 3
                    ? 'md:grid-cols-2 lg:grid-cols-3'
                    : 'lg:grid-cols-2 lg:gap-10',
                )}
              >
                {gridEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
