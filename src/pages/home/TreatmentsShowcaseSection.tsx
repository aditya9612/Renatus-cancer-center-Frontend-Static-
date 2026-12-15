import { ArrowRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ServiceCard } from '@/components/cards/ServiceCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import { HOSPITAL_SERVICES } from '@/data/services';
import { TREATMENTS } from '@/data/treatments';
import { cn } from '@/utils/cn';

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
 * Merged Treatments & Clinical Services section:
 * Connects the 7 confirmed patient pathways directly with Renatus's clinical service suites.
 */
export function TreatmentsShowcaseSection() {
  const [selectedFilter, setSelectedFilter] = useState<ShowcaseFilter>('All');

  const visibleServices = useMemo(
    () => HOSPITAL_SERVICES.filter((service) => matchesFilter(service.id, selectedFilter)),
    [selectedFilter],
  );

  return (
    <section
      id="our-services"
      aria-labelledby="treatments-services-heading"
      className="section-padding scroll-mt-20 border-t border-border-subtle bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            headingId="treatments-services-heading"
            eyebrow="Treatments & Clinical Services"
            title="Integrated Oncology & Supportive Care"
            description="Explore our confirmed treatment pathways alongside the dedicated clinical, daycare, diagnostic, surgical, and rehabilitation services supporting every patient."
          />

          <Link
            to="/treatments"
            className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-teal transition hover:text-navy"
          >
            <span>Explore All Care Pathways</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* 7 Confirmed Treatment Pathways Directory Strip */}
        <div
          aria-label="Confirmed clinical and supportive care pathways"
          className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {TREATMENTS.map((treatment) => (
            <Link
              key={treatment.id}
              to={treatment.route}
              className="group flex flex-col justify-between rounded-xl border border-border-subtle bg-soft-white p-4 transition hover:border-teal/40 hover:bg-white hover:shadow-sm"
            >
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-teal">
                  {treatment.categoryGroup}
                </span>
                <h3 className="mt-1 font-serif text-lg font-semibold text-navy group-hover:text-teal">
                  {treatment.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
                  {treatment.shortDescription}
                </p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-navy group-hover:text-teal">
                <span>View Pathway</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        {/* Service Category Filter Buttons */}
        <div
          className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-8"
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
                  'rounded-full px-4 py-2 text-xs font-medium transition-all',
                  selectedFilter === option
                    ? 'bg-navy text-white shadow-sm'
                    : 'border border-border-subtle bg-soft-white text-muted hover:border-teal/40 hover:text-navy',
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
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {visibleServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
