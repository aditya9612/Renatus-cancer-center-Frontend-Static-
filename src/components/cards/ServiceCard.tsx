import { ArrowRight, CalendarCheck, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { useSpotlightPointer } from '@/hooks/useSpotlight';
import type { HospitalServiceItem } from '@/types';
import { cn } from '@/utils/cn';

interface ServiceCardProps {
  service: HospitalServiceItem;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
  suppressStretch?: boolean;
}

export function ServiceCard({
  service,
  isExpanded,
  onToggleExpand,
  suppressStretch = false,
}: ServiceCardProps) {
  const { onPointerMove } = useSpotlightPointer<HTMLElement>();
  const [internalExpanded, setInternalExpanded] = useState(false);

  const expanded = isExpanded ?? internalExpanded;
  const detailsPanelId = `service-details-${service.id}`;
  const bookingPath = service.bookingDepartment
    ? `/book-appointment?department=${encodeURIComponent(service.bookingDepartment)}`
    : '/book-appointment';

  const handleToggle = () => {
    if (onToggleExpand) {
      onToggleExpand();
    } else {
      setInternalExpanded((prev) => !prev);
    }
  };

  return (
    <article
      id={`service-${service.id}`}
      onPointerMove={onPointerMove}
      className={cn(
        'renatus-spotlight-card group scroll-mt-28 flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white editorial-shadow transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-teal/35 hover:editorial-shadow-hover',
        suppressStretch ? 'md:self-start' : 'h-full',
      )}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-soft-neutral">
        <ResponsiveImage
          src={service.image}
          alt={service.imageAlt}
          sizes="(min-width: 1024px) 580px, (min-width: 768px) 48vw, 95vw"
          aspectClassName="aspect-[16/10] h-full w-full"
          className="h-full w-full"
          imgClassName={
            service.id === 'onco-nursing' || service.id === 'onco-psychology'
              ? 'object-[50%_20%]'
              : 'object-center'
          }
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal-dark">
            <span className="tabular-nums">{service.numberLabel}</span>
            <span className="mx-2 text-gold-deep" aria-hidden="true">
              /
            </span>
            <span>{service.disciplineTag}</span>
          </p>

          <h3 className="mt-1.5 font-serif text-[clamp(1.15rem,1.05rem+0.4vw,1.35rem)] font-semibold leading-[1.26] text-navy transition-colors group-hover:text-teal-dark">
            {service.title}
          </h3>

          <div
            className="mt-3 h-px w-10 bg-gold/70 transition-all duration-300 group-hover:w-16 group-hover:bg-teal"
            aria-hidden="true"
          />

          <p
            className={cn(
              'text-fluid-body mt-3 leading-[1.65] text-ink/90',
              !expanded && 'line-clamp-2',
            )}
          >
            {service.description}
          </p>
        </div>

        <div
          id={detailsPanelId}
          className="renatus-accordion-panel"
          data-open={expanded ? 'true' : 'false'}
          aria-hidden={!expanded}
        >
          <div
            className={cn(
              'renatus-accordion-inner transition-[visibility] duration-300',
              expanded ? 'visible' : 'invisible',
            )}
          >
            <div className="pt-4">
              <div className="border-t border-border-subtle pt-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-navy">
                  Key Highlights
                </p>
                <ul className="mt-2 space-y-1.5">
                  {service.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-sm leading-[1.55] text-muted"
                    >
                      <span
                        className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3.5 pb-0.5">
                  <Link
                    to={bookingPath}
                    tabIndex={expanded ? undefined : -1}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy transition-colors hover:text-teal-dark"
                  >
                    <CalendarCheck className="h-3.5 w-3.5 text-teal-dark" aria-hidden="true" />
                    <span>Request Consultation</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-auto pt-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-3.5">
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={detailsPanelId}
              aria-label={
                expanded
                  ? `Read less about ${service.title}`
                  : `Read more about ${service.title}`
              }
              onClick={handleToggle}
              className={cn(
                'btn-press inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-colors',
                expanded
                  ? 'border-teal/40 bg-teal/10 text-teal-dark'
                  : 'border-border-subtle bg-soft-white text-navy hover:border-teal/45 hover:bg-white hover:text-teal-dark',
              )}
            >
              <span>{expanded ? 'Read Less' : 'Read More'}</span>
              <ChevronDown
                className={cn(
                  'h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                  expanded && 'rotate-180',
                )}
                aria-hidden="true"
              />
            </button>

            {service.treatmentRoute && (
              <Link
                to={service.treatmentRoute}
                className="group/pathway inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-2 py-2 text-xs font-semibold text-teal-dark transition-colors hover:text-navy"
              >
                <span>Pathway Details</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover/pathway:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
