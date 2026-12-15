import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { DoctorCard } from '@/components/cards/DoctorCard';
import { PageHero } from '@/components/common/PageHero';
import { DEMO_DOCTORS, DOCTOR_SPECIALTIES } from '@/data/doctors';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { AppointmentCtaSection } from '@/pages/home/AppointmentCtaSection';
import type { DoctorSpecialty } from '@/types';
import { cn } from '@/utils/cn';

export default function ExpertsPage() {
  useDocumentMeta({
    title: 'Our Medical Experts | Renatus Cancer Centre',
    description:
      'Browse specialist categories at Renatus Cancer Centre: Medical Oncologists, Breast Surgeons, and Nutritionists.',
    canonicalPath: '/experts',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const param = searchParams.get('specialty');
  const selectedSpecialty: 'All' | DoctorSpecialty = DOCTOR_SPECIALTIES.includes(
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

  const filtered = useMemo(() => {
    if (selectedSpecialty === 'All') return DEMO_DOCTORS;
    return DEMO_DOCTORS.filter((doc) => doc.specialisation === selectedSpecialty);
  }, [selectedSpecialty]);

  return (
    <>
      <PageHero
        eyebrow="Medical Leadership"
        title="Our Medical Experts"
        description="Confirmed clinical categories covering Medical Oncologists, Breast Surgeons, and Clinical Nutritionists."
        breadcrumbs={[{ label: 'Our Experts' }]}
      />

      <section className="section-padding bg-soft-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 rounded-2xl border border-gold/40 bg-white p-4 text-xs leading-relaxed text-navy">
            <strong className="font-semibold">Transparency Note:</strong> Verified Renatus Cancer
            Centre specialist profiles appear alongside illustrative demonstration placeholders
            (individually marked &ldquo;Demo Profile&rdquo;) for roles awaiting verified physician
            bios and OPD schedules.
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter experts by speciality"
          >
            {DOCTOR_SPECIALTIES.map((spec) => (
              <button
                key={spec}
                type="button"
                role="tab"
                aria-selected={selectedSpecialty === spec}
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

          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((doctor, idx) => (
              <Reveal key={doctor.id} delay={idx * 0.06} className="flex h-full">
                <DoctorCard doctor={doctor} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AppointmentCtaSection />
    </>
  );
}
