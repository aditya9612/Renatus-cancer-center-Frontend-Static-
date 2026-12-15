import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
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
      'Answers to common patient questions regarding appointments, medical oncology, breast care, specialists, and consultation preparation.',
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
        description="Helpful answers on requesting an appointment, preparing medical records, and navigating services at Renatus Cancer Centre."
        breadcrumbs={[{ label: 'FAQ' }]}
      />

      <section className="section-padding bg-soft-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {FAQ_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={cn(
                    'rounded-full px-3.5 py-2 text-xs font-medium transition',
                    category === cat
                      ? 'bg-navy text-white'
                      : 'border border-border-subtle bg-white text-muted hover:border-teal/40 hover:text-navy',
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions..."
                aria-label="Search FAQs"
                className="w-full rounded-xl border border-border-subtle bg-white py-2.5 pl-9 pr-3 text-xs text-navy focus:border-teal focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-8 space-y-3">
            {filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={cn(
                    'overflow-hidden rounded-2xl border bg-white transition',
                    isOpen ? 'border-teal/40 shadow-sm' : 'border-border-subtle',
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId((prev) => (prev === faq.id ? null : faq.id))}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-teal">
                        {faq.category}
                      </span>
                      <h2 className="mt-1 font-serif text-lg font-semibold text-navy">
                        {faq.question}
                      </h2>
                    </div>
                    <ChevronDown
                      className={cn(
                        'h-5 w-5 shrink-0 text-navy transition-transform',
                        isOpen && 'rotate-180 text-teal',
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <p className="border-t border-border-subtle/70 px-6 py-4 text-sm leading-relaxed text-muted">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <AppointmentCtaSection />
    </>
  );
}
