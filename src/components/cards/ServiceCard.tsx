import { ArrowRight, CalendarCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { useSpotlightPointer } from '@/hooks/useSpotlight';
import type { HospitalServiceItem } from '@/types';

interface ServiceCardProps {
  service: HospitalServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const { onPointerMove } = useSpotlightPointer<HTMLElement>();
  const bookingPath = service.bookingDepartment
    ? `/book-appointment?department=${encodeURIComponent(service.bookingDepartment)}`
    : '/book-appointment';

  return (
    <article
      id={`service-${service.id}`}
      onPointerMove={onPointerMove}
      className="renatus-spotlight-card group scroll-mt-28 flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white editorial-shadow transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-teal/35 hover:editorial-shadow-hover"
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

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal-dark">
            <span className="tabular-nums">{service.numberLabel}</span>
            <span className="mx-2 text-gold-deep" aria-hidden="true">
              /
            </span>
            <span>{service.disciplineTag}</span>
          </p>

          <h3 className="mt-2 font-serif text-[22px] font-semibold leading-[1.26] text-navy transition-colors group-hover:text-teal-dark sm:text-2xl">
            {service.title}
          </h3>

          <div
            className="mt-3.5 h-px w-12 bg-gold/70 transition-all duration-300 group-hover:w-20 group-hover:bg-teal"
            aria-hidden="true"
          />

          <p className="mt-4 text-[15px] leading-[1.68] text-ink/90">
            {service.description}
          </p>
        </div>

        <div className="mt-5 border-t border-border-subtle pt-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-navy">
            Key Highlights
          </p>
          <ul className="mt-2.5 space-y-2">
            {service.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2.5 text-sm leading-[1.58] text-muted"
              >
                <span
                  className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
          <Link
            to={bookingPath}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy transition-colors hover:text-teal-dark"
          >
            <CalendarCheck className="h-3.5 w-3.5 text-teal-dark" aria-hidden="true" />
            <span>Request Consultation</span>
          </Link>
          {service.treatmentRoute && (
            <Link
              to={service.treatmentRoute}
              className="inline-flex items-center gap-1 text-xs font-semibold text-teal-dark transition-colors hover:text-navy"
            >
              <span>Pathway Details</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
