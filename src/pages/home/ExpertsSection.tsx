import { ArrowRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { DoctorCard } from '@/components/cards/DoctorCard';
import { DepartmentCareCard } from '@/components/common/DepartmentCareCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import {
  DOCTOR_SPECIALTIES,
  DOCTOR_SPECIALTY_FILTER_OPTIONS,
  getDoctorsBySpecialty,
} from '@/data/doctors';
import type { DoctorSpecialty } from '@/types';
import { cn } from '@/utils/cn';

export function ExpertsSection() {
  const [selectedSpecialty, setSelectedSpecialty] = useState<'All' | DoctorSpecialty>('All');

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
    <section aria-labelledby="home-experts-heading" className="section-padding bg-soft-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            headingId="home-experts-heading"
            eyebrow="Our Medical Experts"
            title="Collaborative Oncology & Supportive Care Team"
            description="Consult with our verified specialists or explore department-level consultation scheduling across Medical Oncology, Breast Surgery, Psychology, Nutrition, and Physiotherapy."
          />

          <Link
            to="/experts"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-teal hover:text-navy"
          >
            <span>View Full Directory</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div
          className="mt-8 flex flex-wrap items-center justify-between gap-4"
        >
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
            {filteredDoctors.length > 0
              ? `${filteredDoctors.length} verified specialist ${filteredDoctors.length === 1 ? 'profile' : 'profiles'}`
              : 'Department consultation coordination available'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredDoctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}

          {specialtiesWithoutIndividualProfiles.map((spec) => (
            <DepartmentCareCard key={spec} specialty={spec} />
          ))}
        </div>
      </div>
    </section>
  );
}
