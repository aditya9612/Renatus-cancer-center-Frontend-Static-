import { ArrowRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { DoctorCard } from '@/components/cards/DoctorCard';
import { DepartmentCareCard } from '@/components/common/DepartmentCareCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import {
  DOCTOR_SPECIALTIES,
  DOCTOR_SPECIALTY_FILTER_OPTIONS,
  getDoctorsBySpecialty,
} from '@/data/doctors';
import { useInView } from '@/hooks/useInView';
import type { DoctorSpecialty } from '@/types';
import { cn } from '@/utils/cn';

export function ExpertsSection() {
  const [selectedSpecialty, setSelectedSpecialty] = useState<'All' | DoctorSpecialty>('All');
  const { ref: resultsRef, inView: resultsInView } = useInView<HTMLDivElement>();

  const filteredDoctors = useMemo(
    () => getDoctorsBySpecialty(selectedSpecialty),
    [selectedSpecialty],
  );

  const specialtiesWithoutIndividualProfiles = useMemo(() => {
    if (selectedSpecialty === 'All') {
      return DOCTOR_SPECIALTIES.filter(
        (spec) => getDoctorsBySpecialty(spec).length === 0,
      );
    }
    return filteredDoctors.length === 0 ? [selectedSpecialty] : [];
  }, [selectedSpecialty, filteredDoctors.length]);

  return (
    <section aria-labelledby="home-experts-heading" className="section-padding scroll-mt-24 bg-soft-neutral/55">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              headingId="home-experts-heading"
              eyebrow="Our Medical Experts"
              title="Collaborative Oncology & Supportive Care Team"
              description="Consult with our verified specialists or explore department-level consultation scheduling across Medical Oncology, Breast Surgery, Psychology, Nutrition, and Physiotherapy."
            />

            <Link
              to="/experts"
              className="group inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-teal-dark hover:text-navy"
            >
              <span>View Full Directory</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        <Reveal direction="up" delay={60}>
          <p className="mt-7 max-w-[72ch] text-sm leading-[1.74] text-muted sm:text-[15px]">
            Our team brings together verified specialists and coordinated department pathways across
            Medical Oncology, Breast Surgery, Psychology, Nutrition, and Physiotherapy—each focused
            on guiding patients and families with clarity at every step of care.
          </p>
        </Reveal>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3.5 border-b border-border-subtle pb-5">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter specialists by category"
          >
            {DOCTOR_SPECIALTY_FILTER_OPTIONS.map((spec) => (
              <button
                key={spec}
                type="button"
                aria-pressed={selectedSpecialty === spec}
                onClick={() => setSelectedSpecialty(spec)}
                className={cn(
                  'btn-press min-h-[38px] rounded-lg px-4 py-2 text-xs font-medium',
                  selectedSpecialty === spec
                    ? 'bg-navy text-white shadow-sm'
                    : 'border border-border-subtle bg-white text-muted hover:border-teal/45 hover:text-navy',
                )}
              >
                {spec}
              </button>
            ))}
          </div>

          <p className="text-xs font-medium text-muted" aria-live="polite">
            {filteredDoctors.length > 0
              ? `${filteredDoctors.length} verified specialist ${filteredDoctors.length === 1 ? 'profile' : 'profiles'}`
              : 'Department consultation coordination available'}
          </p>
        </div>

        <div
          ref={resultsRef}
          data-direction="up"
          data-visible={resultsInView ? 'true' : 'false'}
          className="renatus-reveal mt-8"
        >
          <div key={selectedSpecialty} className="renatus-filter-enter space-y-8">
            {/* Verified Individual Specialist Portraits */}
            {filteredDoctors.length > 0 && (
              <div
                className={cn(
                  'grid grid-cols-1 gap-5',
                  filteredDoctors.length === 1
                    ? 'max-w-md'
                    : filteredDoctors.length === 2
                      ? 'min-[600px]:grid-cols-2 lg:mx-auto lg:max-w-4xl'
                      : 'min-[600px]:grid-cols-2 lg:grid-cols-3',
                )}
              >
                {filteredDoctors.map((doctor) => (
                  <DoctorCard key={doctor.id} doctor={doctor} />
                ))}
              </div>
            )}

            {/* Balanced Department Coordination Cards */}
            {specialtiesWithoutIndividualProfiles.length > 0 && (
              <div>
                {filteredDoctors.length > 0 && (
                  <div className="mb-5 flex items-center gap-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy">
                      Coordinated Department Consultations
                    </span>
                    <span className="h-px flex-1 bg-border-subtle" aria-hidden="true" />
                  </div>
                )}
                <div
                  className={cn(
                    'grid grid-cols-1 gap-5',
                    specialtiesWithoutIndividualProfiles.length === 1
                      ? 'max-w-xl'
                      : specialtiesWithoutIndividualProfiles.length === 2
                        ? 'min-[600px]:grid-cols-2'
                        : 'min-[600px]:grid-cols-2 lg:grid-cols-3',
                  )}
                >
                  {specialtiesWithoutIndividualProfiles.map((spec) => (
                    <DepartmentCareCard key={spec} specialty={spec} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
