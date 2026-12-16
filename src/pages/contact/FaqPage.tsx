import { ChevronDown, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Reveal } from '@/components/animations/Reveal';
import { EmergencyNotice } from '@/components/common/EmergencyNotice';
import { PageHero } from '@/components/common/PageHero';
import { FAQ_CATEGORIES, FAQS } from '@/data/faq';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { AppointmentCtaSection } from '@/pages/home/AppointmentCtaSection';
import type { FaqItem } from '@/types';
import { cn } from '@/utils/cn';

export default function FaqPage() {
  useDocumentMeta({
    title: 'Frequently Asked Questions | Renatus Cancer Centre',
    description:
      'Answers to common patient questions regarding appointments, medical oncology, breast care, specialists, billing documentation, and consultation preparation.',
    canonicalPath: '/faq',
  });

  const [category, setCategory] = useState<'All' | FaqItem['category']>('All');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS.filter((item) => {
      const catMatch = category === 'All' || item.category === category;
      const textMatch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [category, query]);

  return (
    <>
      <PageHero
        eyebrow="Patient Guidance"
        title="Frequently Asked Questions"
        description="Helpful answers on requesting an appointment, OPD confirmation, preparing medical records, and navigating services at Renatus Cancer Centre."
        breadcrumbs={[{ label: 'FAQ' }]}
      />

      <section className="section-padding bg-soft-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="up">
            <EmergencyNotice className="mb-8" />
          </Reveal>

          <div className="flex flex-col gap-4 border-b border-border-subtle pb-6 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter FAQs by category">
              {FAQ_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={category === cat}
                  onClick={() => setCategory(cat)}
                  className={cn(
                    'btn-press min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-medium',
                    category === cat
                      ? 'bg-navy text-white shadow-sm'
                      : 'border border-border-subtle bg-white text-muted hover:border-teal/45 hover:text-navy',
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-64 md:shrink-0">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions..."
                aria-label="Search FAQs"
                className="min-h-[42px] w-full rounded-xl border border-border-subtle bg-white py-2.5 pl-9 pr-3 text-xs text-navy transition focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
              />
            </div>
          </div>

          {filteredFaqs.length > 0 ? (
            <div key={`${category}-${query}`} className="renatus-filter-enter mt-8 space-y-3">
              {filteredFaqs.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={cn(
                      'overflow-hidden rounded-2xl border bg-white transition-all duration-250',
                      isOpen
                        ? 'border-teal/45 border-l-4 border-l-teal editorial-shadow'
                        : 'border-border-subtle hover:border-teal/30',
                    )}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-page-panel-${faq.id}`}
                      onClick={() => setOpenId((prev) => (prev === faq.id ? null : faq.id))}
                      className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-6 sm:py-5"
                    >
                      <div className="min-w-0 flex-1">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-teal-dark">
                          {faq.category}
                        </span>
                        <h2 className="mt-1 font-serif text-lg font-semibold leading-snug text-navy">
                          {faq.question}
                        </h2>
                      </div>
                      <ChevronDown
                        className={cn(
                          'h-5 w-5 shrink-0 text-navy transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                          isOpen && 'rotate-180 text-teal-dark',
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      id={`faq-page-panel-${faq.id}`}
                      className="renatus-accordion-panel"
                      data-open={isOpen ? 'true' : 'false'}
                      aria-hidden={!isOpen}
                    >
                      <div className="renatus-accordion-inner">
                        <p className="border-t border-border-subtle/75 px-4 pb-4 pt-3.5 text-sm leading-[1.72] text-muted sm:px-6 sm:pb-5 sm:pt-4">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-border-subtle bg-white p-10 text-center editorial-shadow">
              <p className="font-serif text-xl text-navy">No matching questions found.</p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setQuery('');
                }}
                className="btn-press mt-4 rounded-lg bg-navy px-4 py-2.5 text-xs font-medium text-white hover:bg-teal"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <AppointmentCtaSection />
    </>
  );
}
