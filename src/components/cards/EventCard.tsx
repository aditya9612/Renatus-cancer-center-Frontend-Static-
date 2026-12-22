import { ArrowRight, Calendar, Images, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { useSpotlightPointer } from '@/hooks/useSpotlight';
import type { EventItem } from '@/types';

interface EventCardProps {
  event: EventItem;
  featured?: boolean;
}

export function EventCard({ event, featured = false }: EventCardProps) {
  const photoCount = event.gallery?.length ?? 0;
  const { onPointerMove } = useSpotlightPointer<HTMLElement>();

  if (featured) {
    return (
      <article
        onPointerMove={onPointerMove}
        className="renatus-spotlight-card group grid overflow-hidden rounded-2xl border border-border-subtle bg-white editorial-shadow transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-teal/40 hover:editorial-shadow-hover lg:grid-cols-12"
      >
        <Link to={`/events/${event.slug}`} className="relative block overflow-hidden bg-soft-neutral lg:col-span-6">
          <ResponsiveImage
            src={event.image}
            webpSrc={event.webpSrc}
            avifSrc={event.avifSrc}
            webpSrcSet={event.webpSrcSet}
            avifSrcSet={event.avifSrcSet}
            sizes="(min-width: 1024px) 620px, 95vw"
            width={event.imageWidth}
            height={event.imageHeight}
            alt={event.imageAlt}
            aspectClassName="aspect-[16/10] lg:h-full lg:aspect-auto"
            imgClassName="object-[50%_28%]"
          />
        </Link>

        <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-md border border-border-subtle bg-soft-white px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-dark">
                {event.category}
              </span>
              {photoCount > 0 && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                  <Images className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                  <span>
                    {photoCount} Event {photoCount === 1 ? 'Photo' : 'Photos'}
                  </span>
                </span>
              )}
            </div>

            {event.subtitle && (
              <p className="mt-3 text-[11px] font-semibold uppercase leading-snug tracking-[0.1em] text-gold-deep">
                {event.subtitle}
              </p>
            )}

            <h3 className="mt-2 font-serif text-[clamp(1.25rem,1.1rem+0.6vw,1.55rem)] font-semibold leading-snug text-navy transition-colors group-hover:text-teal-dark">
              <Link to={`/events/${event.slug}`}>{event.title}</Link>
            </h3>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-muted">
              {event.verifiedDate && (
                <p className="inline-flex items-center gap-1.5 text-navy/85">
                  <Calendar className="h-3.5 w-3.5 shrink-0 text-teal-dark" aria-hidden="true" />
                  <span>{event.verifiedDate}</span>
                </p>
              )}
              <p className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-teal-dark" aria-hidden="true" />
                <span>{event.location}</span>
              </p>
            </div>

            <p className="mt-3.5 text-sm leading-[1.7] text-ink/90">
              {event.shortDescription}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-4">
            <Link
              to={`/events/${event.slug}`}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy transition-colors group-hover:text-teal-dark"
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
    );
  }

  return (
    <article
      onPointerMove={onPointerMove}
      className="renatus-spotlight-card group flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white editorial-shadow transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-teal/40 hover:editorial-shadow-hover"
    >
      <div className="relative overflow-hidden bg-soft-neutral">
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
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-md border border-border-subtle bg-soft-white px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-dark">
              {event.category}
            </span>
            {photoCount > 0 && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-muted">
                <Images className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                <span>{photoCount} Photos</span>
              </span>
            )}
          </div>

          {event.subtitle && (
            <p className="mt-2.5 text-[11px] font-semibold uppercase leading-snug tracking-[0.08em] text-gold-deep">
              {event.subtitle}
            </p>
          )}

          <h3 className="mt-1.5 font-serif text-[clamp(1.1rem,1.02rem+0.35vw,1.25rem)] font-semibold leading-snug text-navy transition-colors group-hover:text-teal-dark">
            <Link to={`/events/${event.slug}`}>{event.title}</Link>
          </h3>

          <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-muted">
            {event.verifiedDate && (
              <p className="inline-flex items-center gap-1.5 text-navy/85">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-teal-dark" aria-hidden="true" />
                <span>{event.verifiedDate}</span>
              </p>
            )}
            <p className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-teal-dark" aria-hidden="true" />
              <span>{event.location}</span>
            </p>
          </div>

          <p className="text-fluid-body mt-3 line-clamp-3 leading-relaxed text-muted">
            {event.shortDescription}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-3.5">
          <Link
            to={`/events/${event.slug}`}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy transition-colors group-hover:text-teal-dark"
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
  );
}
