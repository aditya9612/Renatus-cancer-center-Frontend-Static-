import {
  ArrowRight,
  Brain,
  Dumbbell,
  Ribbon,
  Salad,
  Scissors,
  ShieldCheck,
  Syringe,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { ServiceCard } from '@/components/cards/ServiceCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import { HOSPITAL_SERVICES } from '@/data/services';
import { TREATMENTS } from '@/data/treatments';
import { useInView } from '@/hooks/useInView';
import { useSpotlightPointer } from '@/hooks/useSpotlight';
import type { TreatmentItem } from '@/types';
import { cn } from '@/utils/cn';

/** Medical icon per confirmed care pathway — same mapping used in TreatmentCard */
const PATHWAY_ICONS: Record<TreatmentItem['id'], LucideIcon> = {
  'medical-oncology': Syringe,
  'breast-cancer': Ribbon,
  'breast-surgery': Scissors,
  'cancer-prevention': ShieldCheck,
  nutrition: Salad,
  'mental-health': Brain,
  physiotherapy: Dumbbell,
};

type ShowcaseFilter =
  | 'All'
  | 'Medical Oncology & Diagnostics'
  | 'Surgery & Breast Care'
  | 'Supportive Oncology';

const FILTER_OPTIONS: ShowcaseFilter[] = [
  'All',
  'Medical Oncology & Diagnostics',
  'Surgery & Breast Care',
  'Supportive Oncology',
];

function matchesFilter(serviceId: string, filter: ShowcaseFilter): boolean {
  if (filter === 'All') return true;
  if (filter === 'Medical Oncology & Diagnostics') {
    return [
      'chemotherapy-daycare',
      'immunotherapy',
      'targeted-therapy',
      'procedures',
      'onco-nursing',
      'pathology-diagnostics',
    ].includes(serviceId);
  }
  if (filter === 'Surgery & Breast Care') {
    return serviceId === 'surgical-oncology';
  }
  return ['onco-physiotherapy', 'onco-nutrition', 'onco-psychology'].includes(serviceId);
}

/**
 * Treatments & Clinical Services discovery experience:
 * Balanced 3+4 layout for the 7 confirmed treatment pathways paired with filterable clinical services.
 */
export function TreatmentsShowcaseSection() {
  const [selectedFilter, setSelectedFilter] = useState<ShowcaseFilter>('All');
  const { ref: servicesRef, inView: servicesInView } = useInView<HTMLDivElement>();
  const { onPointerMove: handleCardSpotlight } = useSpotlightPointer<HTMLAnchorElement>();

  const coreAndSurgicalPathways = useMemo(() => TREATMENTS.slice(0, 3), []);
  const preventionAndSupportivePathways = useMemo(() => TREATMENTS.slice(3, 7), []);

  const visibleServices = useMemo(
    () => HOSPITAL_SERVICES.filter((service) => matchesFilter(service.id, selectedFilter)),
    [selectedFilter],
  );

  return (
    <section
      id="our-services"
      aria-labelledby="treatments-services-heading"
      className="section-padding scroll-mt-24 border-t border-border-subtle bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              headingId="treatments-services-heading"
              eyebrow="Treatments & Clinical Services"
              title="Integrated Oncology & Supportive Care"
              description="Explore our confirmed treatment pathways alongside the dedicated clinical, daycare, diagnostic, surgical, and rehabilitation services supporting every patient."
            />

            <Link
              to="/treatments"
              className="group inline-flex shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-teal-dark transition hover:text-navy"
            >
              <span>Explore All Care Pathways</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        {/* 7 Confirmed Treatment Pathways — Balanced 3 + 4 Architectural Layout */}
        <div aria-label="Confirmed clinical and supportive care pathways" className="mt-8 space-y-3.5">
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
            {coreAndSurgicalPathways.map((treatment, idx) => {
              const PathwayIcon = PATHWAY_ICONS[treatment.id];
              return (
                <Reveal key={treatment.id} direction="up" delay={idx * 60} className="h-full">
                  <Link
                    to={treatment.route}
                    onPointerMove={handleCardSpotlight}
                    className="renatus-spotlight-card group flex h-full flex-col justify-between rounded-xl border border-border-subtle bg-soft-white p-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-teal/45 hover:bg-white hover:editorial-shadow"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-teal-dark">
                          {treatment.categoryGroup}
                        </span>
                        <div className="flex shrink-0 items-center gap-2">
                          {PathwayIcon && (
                            <span
                              aria-hidden="true"
                              className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal/10 text-teal transition-colors duration-300 group-hover:bg-teal/18 group-hover:text-teal-dark"
                            >
                              <PathwayIcon className="h-[19px] w-[19px]" strokeWidth={1.6} />
                            </span>
                          )}
                          <span className="text-[11px] font-medium tabular-nums text-gold-deep">
                            0{idx + 1}
                          </span>
                        </div>
                      </div>
                      <h3 className="mt-2 font-serif text-lg font-semibold text-navy transition-colors group-hover:text-teal-dark">
                        {treatment.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                        {treatment.shortDescription}
                      </p>
                    </div>
                    <span className="mt-3.5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy transition-colors group-hover:text-teal-dark">
                      <span>View Pathway</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-3.5 min-[600px]:grid-cols-2 lg:grid-cols-4">
            {preventionAndSupportivePathways.map((treatment, idx) => {
              const PathwayIcon = PATHWAY_ICONS[treatment.id];
              return (
                <Reveal key={treatment.id} direction="up" delay={(idx + 1) * 55} className="h-full">
                  <Link
                    to={treatment.route}
                    onPointerMove={handleCardSpotlight}
                    className="renatus-spotlight-card group flex h-full flex-col justify-between rounded-xl border border-border-subtle bg-soft-neutral/45 p-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-teal/45 hover:bg-white hover:editorial-shadow"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-teal-dark">
                          {treatment.categoryGroup}
                        </span>
                        <div className="flex shrink-0 items-center gap-1.5">
                          {PathwayIcon && (
                            <span
                              aria-hidden="true"
                              className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal/10 text-teal transition-colors duration-300 group-hover:bg-teal/18 group-hover:text-teal-dark"
                            >
                              <PathwayIcon className="h-[18px] w-[18px]" strokeWidth={1.6} />
                            </span>
                          )}
                          <span className="text-[11px] font-medium tabular-nums text-gold-deep">
                            0{idx + 4}
                          </span>
                        </div>
                      </div>
                      <h3 className="mt-1.5 font-serif text-base font-semibold text-navy transition-colors group-hover:text-teal-dark">
                        {treatment.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
                        {treatment.shortDescription}
                      </p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-navy transition-colors group-hover:text-teal-dark">
                      <span>View Pathway</span>
                      <ArrowRight
                        className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Service Category Filter Buttons */}
        <div
          className="mt-10 flex flex-wrap items-center justify-between gap-3.5 border-t border-border-subtle pt-7"
          aria-label="Clinical service category filters"
        >
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter clinical services">
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={selectedFilter === option}
                onClick={() => setSelectedFilter(option)}
                className={cn(
                  'btn-press min-h-[38px] rounded-lg px-4 py-2 text-xs font-medium',
                  selectedFilter === option
                    ? 'bg-navy text-white shadow-sm'
                    : 'border border-border-subtle bg-soft-white text-muted hover:border-teal/45 hover:bg-soft-neutral/60 hover:text-navy',
                )}
              >
                {option}
              </button>
            ))}
          </div>
          <p className="text-xs font-medium text-muted" aria-live="polite">
            Showing {visibleServices.length} clinical{' '}
            {visibleServices.length === 1 ? 'service' : 'services'}
          </p>
        </div>

        {/* Clinical & Image-Led Service Showcase */}
        <div
          ref={servicesRef}
          data-direction="up"
          data-visible={servicesInView ? 'true' : 'false'}
          className="renatus-reveal mt-6"
        >
          <div
            key={selectedFilter}
            className="renatus-filter-enter grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6"
          >
            {visibleServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
