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
      'Explore oncology services at Renatus Cancer Centre: Medical Oncology, Breast Cancer Care, Breast Surgery, Cancer Prevention, Nutrition, Mental Health, and Physiotherapy.',
    canonicalPath: '/treatments',
  });

  const [selectedGroup, setSelectedGroup] =
    useState<'All' | TreatmentItem['categoryGroup']>('All');

  const filtered = useMemo(() => {
    if (selectedGroup === 'All') return TREATMENTS;
    return TREATMENTS.filter((item) => item.categoryGroup === selectedGroup);
  }, [selectedGroup]);

  const coreAndSurgical = useMemo(() => TREATMENTS.slice(0, 3), []);
  const preventionAndSupportive = useMemo(() => TREATMENTS.slice(3, 7), []);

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
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-6">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter treatments by group">
              {GROUPS.map((group) => (
                <button
                  key={group}
                  type="button"
                  aria-pressed={selectedGroup === group}
                  onClick={() => setSelectedGroup(group)}
                  className={cn(
                    'btn-press min-h-[40px] rounded-lg px-4 py-2 text-xs font-medium',
                    selectedGroup === group
                      ? 'bg-navy text-white shadow-sm'
                      : 'border border-border-subtle bg-white text-muted hover:border-teal/45 hover:text-navy',
                  )}
                >
                  {group}
                </button>
              ))}
            </div>

            <p className="text-xs font-medium text-muted" aria-live="polite">
              Showing {filtered.length} care {filtered.length === 1 ? 'pathway' : 'pathways'}
            </p>
          </div>

          {selectedGroup === 'All' ? (
            <div key="All" className="renatus-filter-enter mt-8 space-y-10 sm:mt-10 sm:space-y-12">
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy">
                    Core Oncology &amp; Breast Care Pathways
                  </span>
                  <span className="h-px flex-1 bg-border-subtle" aria-hidden="true" />
                </div>
                <div className="grid grid-cols-1 gap-6 min-[600px]:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                  {coreAndSurgical.map((item, idx) => (
                    <Reveal key={item.id} direction="up" delay={idx * 60} className="h-full">
                      <TreatmentCard treatment={item} />
                    </Reveal>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy">
                    Prevention &amp; Supportive Oncology Pillars
                  </span>
                  <span className="h-px flex-1 bg-border-subtle" aria-hidden="true" />
                </div>
                <div className="grid grid-cols-1 gap-6 min-[600px]:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                  {preventionAndSupportive.map((item, idx) => (
                    <Reveal key={item.id} direction="up" delay={idx * 55} className="h-full">
                      <TreatmentCard treatment={item} />
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div
              key={selectedGroup}
              className={cn(
                'renatus-filter-enter mt-8 grid grid-cols-1 gap-6 sm:mt-10 lg:gap-7',
                filtered.length === 1
                  ? 'max-w-md'
                  : filtered.length === 2
                    ? 'min-[600px]:grid-cols-2 lg:max-w-4xl'
                    : filtered.length === 4
                      ? 'min-[600px]:grid-cols-2 lg:grid-cols-4'
                      : 'min-[600px]:grid-cols-2 lg:grid-cols-3',
              )}
            >
              {filtered.map((item) => (
                <TreatmentCard key={item.id} treatment={item} />
              ))}
            </div>
          )}
        </div>
      </section>

      <AppointmentCtaSection />
    </>
  );
}
