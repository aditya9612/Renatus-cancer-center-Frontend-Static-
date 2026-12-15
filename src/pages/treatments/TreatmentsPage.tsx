import { useMemo, useState } from 'react';
import { Reveal } from '@/components/animations/Reveal';
import { TreatmentCard } from '@/components/cards/TreatmentCard';
import { PageHero } from '@/components/common/PageHero';
import { TREATMENTS } from '@/data/treatments';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { AppointmentCtaSection } from '@/pages/home/AppointmentCtaSection';
import type { TreatmentItem } from '@/types';
import { cn } from '@/utils/cn';

const GROUPS: Array<'All' | TreatmentItem['categoryGroup']> = [
  'All',
  'Core Oncology',
  'Surgical & Breast Care',
  'Prevention & Supportive Care',
];

export default function TreatmentsPage() {
  useDocumentMeta({
    title: 'Treatments & Specialities | Renatus Cancer Centre',
    description:
      'Explore confirmed oncology services at Renatus Cancer Centre: Medical Oncology, Breast Cancer Care, Breast Surgery, Cancer Prevention, Nutrition, Mental Health, and Physiotherapy.',
    canonicalPath: '/treatments',
  });

  const [selectedGroup, setSelectedGroup] =
    useState<'All' | TreatmentItem['categoryGroup']>('All');

  const filtered = useMemo(() => {
    if (selectedGroup === 'All') return TREATMENTS;
    return TREATMENTS.filter((item) => item.categoryGroup === selectedGroup);
  }, [selectedGroup]);

  return (
    <>
      <PageHero
        eyebrow="Confirmed Care Pathways"
        title="Treatments & Supportive Oncology Specialities"
        description="Every department at Renatus Cancer Centre works collaboratively so clinical treatment, preventive awareness, and supportive healing stay aligned."
        breadcrumbs={[{ label: 'Treatments' }]}
      />

      <section className="section-padding bg-soft-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {GROUPS.map((group) => (
              <button
                key={group}
                type="button"
                onClick={() => setSelectedGroup(group)}
                className={cn(
                  'rounded-full px-4 py-2 text-xs font-medium transition-all',
                  selectedGroup === group
                    ? 'bg-navy text-white shadow-sm'
                    : 'border border-border-subtle bg-white text-muted hover:border-teal/40 hover:text-navy',
                )}
              >
                {group}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <TreatmentCard treatment={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AppointmentCtaSection />
    </>
  );
}
