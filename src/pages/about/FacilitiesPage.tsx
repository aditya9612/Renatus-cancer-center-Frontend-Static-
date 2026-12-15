import { Expand } from 'lucide-react';
import { useMemo, useState } from 'react';
import { LightboxModal } from '@/components/common/LightboxModal';
import { PageHero } from '@/components/common/PageHero';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { FACILITIES, FACILITY_CATEGORIES } from '@/data/facilities';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { AppointmentCtaSection } from '@/pages/home/AppointmentCtaSection';
import type { FacilityItem } from '@/types';
import { cn } from '@/utils/cn';

export default function FacilitiesPage() {
  useDocumentMeta({
    title: 'Hospital Facilities | Renatus Cancer Centre',
    description:
      'Explore consultation rooms, treatment areas, hospital interiors, and patient rehabilitation spaces designed for calm oncology care in Pune.',
    canonicalPath: '/facilities',
  });

  const [category, setCategory] = useState<'All' | FacilityItem['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (category === 'All') return FACILITIES;
    return FACILITIES.filter((item) => item.category === category);
  }, [category]);

  return (
    <>
      <PageHero
        eyebrow="Centre Environment"
        title="Hospital Facilities & Patient Care Spaces"
        description="Calm, private, daylight-filled environments designed to ease clinical anxiety across consultation, therapy, and recovery areas."
        breadcrumbs={[{ label: 'Hospital Facilities' }]}
      />

      <section className="section-padding bg-soft-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter facilities by area">
              {FACILITY_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={category === cat}
                  onClick={() => setCategory(cat)}
                  className={cn(
                    'rounded-full px-4 py-2 text-xs font-medium transition-all',
                    category === cat
                      ? 'bg-navy text-white shadow-sm'
                      : 'border border-border-subtle bg-white text-muted hover:border-teal/40 hover:text-navy',
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
            <span className="text-xs text-muted">
              Click any visual to inspect inside the lightbox
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => (
              <div
                key={item.id}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white editorial-shadow transition-shadow hover:editorial-shadow-hover"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Inspect ${item.title}`}
                  className="group flex h-full w-full flex-col text-left"
                >
                  <div className="relative w-full">
                    <ResponsiveImage
                      src={item.image}
                      alt={item.imageAlt}
                      sizes="(min-width: 1024px) 380px, (min-width: 640px) 48vw, 95vw"
                      aspectClassName="aspect-[16/10]"
                    />
                    <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-navy/80 text-white transition group-hover:bg-teal">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="p-6">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-teal">
                      {item.category}
                    </span>
                    <h2 className="mt-1.5 font-serif text-xl font-semibold text-navy">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal
        slides={filtered}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />

      <AppointmentCtaSection />
    </>
  );
}
