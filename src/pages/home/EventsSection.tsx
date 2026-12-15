import { ArrowRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { EventCard } from '@/components/cards/EventCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import { EVENT_CATEGORIES, EVENTS_PAGE_COPY, RENATUS_EVENTS } from '@/data/events';
import type { EventItem } from '@/types';
import { cn } from '@/utils/cn';

export function EventsSection() {
  const [categoryFilter, setCategoryFilter] = useState<'All' | EventItem['category']>('All');

  const visibleEvents = useMemo(() => {
    if (categoryFilter === 'All') return RENATUS_EVENTS;
    return RENATUS_EVENTS.filter((evt) => evt.category === categoryFilter);
  }, [categoryFilter]);

  return (
    <section id="events-activities" aria-labelledby="home-events-heading" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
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
                    'rounded-full px-4 py-2 text-xs font-medium transition-all',
                    categoryFilter === category
                      ? 'bg-navy text-white shadow-sm'
                      : 'border border-border-subtle bg-soft-white text-muted hover:border-teal/40 hover:text-navy',
                  )}
                >
                  {category}
                </button>
              ))}
            </div>

            <Link
              to="/events"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-teal transition-colors hover:text-navy"
            >
              <span>All Events</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div
          className={cn(
            'mt-10 grid grid-cols-1 gap-8',
            visibleEvents.length >= 3
              ? 'md:grid-cols-2 lg:grid-cols-3'
              : 'lg:grid-cols-2 lg:gap-10',
          )}
        >
          {visibleEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>
  );
}
