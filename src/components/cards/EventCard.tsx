import { ArrowRight, Calendar, Images, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SpotlightCard } from '@/components/animations/SpotlightCard';
import { DemoBadge } from '@/components/common/DemoBadge';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import type { EventItem } from '@/types';

interface EventCardProps {
  event: EventItem;
}

export function EventCard({ event }: EventCardProps) {
  const photoCount = event.gallery?.length ?? 0;

  return (
    <SpotlightCard
      spotlightColor="rgba(22, 124, 128, 0.1)"
      enableTilt
      maxTilt={2}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white editorial-shadow transition-all duration-300 hover:border-teal/35 hover:editorial-shadow-hover"
    >
      <article className="flex h-full flex-col">
        <div className="relative overflow-hidden bg-soft-white">
          <Link to={`/events/${event.slug}`} className="block">
            <ResponsiveImage
              src={event.image}
              webpSrc={event.webpSrc}
              avifSrc={event.avifSrc}
              webpSrcSet={event.webpSrcSet}
              avifSrcSet={event.avifSrcSet}
              sizes="(min-width: 1024px) 420px, (min-width: 768px) 48vw, 94vw"
              width={event.imageWidth}
              height={event.imageHeight}
              alt={event.imageAlt}
              aspectClassName="aspect-[3/2]"
              imgClassName="object-[50%_28%]"
            />
          </Link>

          <div className="pointer-events-none absolute left-4 top-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-navy/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
              {event.category}
            </span>
          </div>

          {event.isPlaceholderCover && (
            <div className="pointer-events-none absolute right-4 top-4">
              <DemoBadge label="Illustrative Placeholder" variant="overlay" />
            </div>
          )}

          {photoCount > 0 && (
            <div className="pointer-events-none absolute bottom-3.5 right-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-navy/85 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                <Images className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>
                  {photoCount} Event {photoCount === 1 ? 'Photo' : 'Photos'}
                </span>
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
          <div>
            {event.subtitle && (
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">
                {event.subtitle}
              </p>
            )}

            <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-navy transition-colors group-hover:text-teal sm:text-2xl">
              <Link to={`/events/${event.slug}`}>{event.title}</Link>
            </h3>

            <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-muted">
              {event.verifiedDate && (
                <p className="inline-flex items-center gap-1.5 text-navy/85">
                  <Calendar className="h-3.5 w-3.5 shrink-0 text-teal" aria-hidden="true" />
                  <span>{event.verifiedDate}</span>
                </p>
              )}
              <p className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-teal" aria-hidden="true" />
                <span>{event.location}</span>
              </p>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
              {event.shortDescription}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
            <Link
              to={`/events/${event.slug}`}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy transition-colors group-hover:text-teal"
            >
              <span>View Event Details</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            {photoCount > 0 && (
              <span className="text-[11px] font-medium text-muted">Gallery Included</span>
            )}
          </div>
        </div>
      </article>
    </SpotlightCard>
  );
}
