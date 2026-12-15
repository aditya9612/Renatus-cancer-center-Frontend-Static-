import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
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
          <div className="flex flex-wrap items-center justify-between gap-4">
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
                    'rounded-full px-4 py-2 text-xs font-medium transition-all',
                    selectedSpecialty === spec
                      ? 'bg-navy text-white shadow-sm'
                      : 'border border-border-subtle bg-white text-muted hover:border-teal/40 hover:text-navy',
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

          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDoctors.map((doctor) => (
              <div key={doctor.id} className="flex h-full">
                <DoctorCard doctor={doctor} />
              </div>
            ))}

            {departmentFallbackCards.map((spec) => (
              <div key={spec} className="flex h-full">
                <DepartmentCareCard specialty={spec} />
              </div>
            ))}
          </div>

          <DepartmentReceptionHelpBanner
            specialty={selectedSpecialty === 'All' ? undefined : selectedSpecialty}
          />
        </div>
      </section>

      <AppointmentCtaSection />
    </>
  );
}
