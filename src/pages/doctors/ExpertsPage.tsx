import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { DoctorCard } from '@/components/cards/DoctorCard';
import {
  DepartmentCareCard,
  DepartmentReceptionHelpBanner,
} from '@/components/common/DepartmentCareCard';
import { PageHero } from '@/components/common/PageHero';
import {
  DOCTOR_SPECIALTIES,
  DOCTOR_SPECIALTY_FILTER_OPTIONS,
  getDoctorsBySpecialty,
} from '@/data/doctors';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { AppointmentCtaSection } from '@/pages/home/AppointmentCtaSection';
import type { DoctorSpecialty } from '@/types';
import { cn } from '@/utils/cn';

export default function ExpertsPage() {
  useDocumentMeta({
    title: 'Our Medical Experts | Renatus Cancer Centre',
    description:
      'Browse specialist care across Medical Oncologists, Breast Surgeons, Psychology, Nutritionists, and Physiotherapy at Renatus Cancer Centre in Pune.',
    canonicalPath: '/experts',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const param = searchParams.get('specialty');
  const selectedSpecialty: 'All' | DoctorSpecialty = DOCTOR_SPECIALTY_FILTER_OPTIONS.includes(
    param as 'All' | DoctorSpecialty,
  )
    ? (param as 'All' | DoctorSpecialty)
    : 'All';

  const handleSelectSpecialty = (spec: 'All' | DoctorSpecialty) => {
    if (spec === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ specialty: spec });
    }
  };

  const filteredDoctors = useMemo(
    () => getDoctorsBySpecialty(selectedSpecialty),
    [selectedSpecialty],
  );

  const departmentFallbackCards = useMemo(() => {
    if (selectedSpecialty === 'All') {
      return DOCTOR_SPECIALTIES.filter((spec) => getDoctorsBySpecialty(spec).length === 0);
    }
    return filteredDoctors.length === 0 ? [selectedSpecialty] : [];
  }, [selectedSpecialty, filteredDoctors.length]);

  return (
    <>
      <PageHero
        eyebrow="Medical & Supportive Leadership"
        title="Our Medical Experts"
        description="Explore verified specialists and coordinated consultation departments across Medical Oncologists, Breast Surgeons, Psychology, Nutritionists, and Physiotherapy."
        breadcrumbs={[{ label: 'Our Experts' }]}
      />

      <section className="section-padding bg-soft-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-6">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter experts by speciality"
            >
              {DOCTOR_SPECIALTY_FILTER_OPTIONS.map((spec) => (
                <button
                  key={spec}
                  type="button"
                  aria-pressed={selectedSpecialty === spec}
                  onClick={() => handleSelectSpecialty(spec)}
                  className={cn(
                    'btn-press min-h-[40px] rounded-lg px-4 py-2 text-xs font-medium',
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
              Showing {filteredDoctors.length} verified specialist{' '}
              {filteredDoctors.length === 1 ? 'profile' : 'profiles'}
              {departmentFallbackCards.length > 0
                ? ` and ${departmentFallbackCards.length} department consultation ${
                    departmentFallbackCards.length === 1 ? 'pathway' : 'pathways'
                  }`
                : ''}
            </p>
          </div>

          <div key={selectedSpecialty} className="renatus-filter-enter mt-8 space-y-10 sm:mt-10 sm:space-y-12">
            {filteredDoctors.length > 0 && (
              <div
                className={cn(
                  'grid grid-cols-1 gap-6 lg:gap-7',
                  filteredDoctors.length === 1
                    ? 'max-w-md'
                    : filteredDoctors.length === 2
                      ? 'min-[600px]:grid-cols-2 lg:mx-auto lg:max-w-4xl'
                      : 'min-[600px]:grid-cols-2 lg:grid-cols-3',
                )}
              >
                {filteredDoctors.map((doctor, idx) => (
                  <Reveal key={doctor.id} direction="up" delay={idx * 65} className="flex h-full">
                    <DoctorCard doctor={doctor} />
                  </Reveal>
                ))}
              </div>
            )}

            {departmentFallbackCards.length > 0 && (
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
                    'grid grid-cols-1 gap-6 lg:gap-7',
                    departmentFallbackCards.length === 1
                      ? 'max-w-xl'
                      : departmentFallbackCards.length === 2
                        ? 'min-[600px]:grid-cols-2'
                        : 'min-[600px]:grid-cols-2 lg:grid-cols-3',
                  )}
                >
                  {departmentFallbackCards.map((spec, idx) => (
                    <Reveal key={spec} direction="up" delay={idx * 60} className="flex h-full">
                      <DepartmentCareCard specialty={spec} />
                    </Reveal>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Reveal direction="up" delay={100}>
            <DepartmentReceptionHelpBanner
              specialty={selectedSpecialty === 'All' ? undefined : selectedSpecialty}
            />
          </Reveal>
        </div>
      </section>

      <AppointmentCtaSection />
    </>
  );
}
