import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { SpotlightCard } from '@/components/animations/SpotlightCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import { FAQS } from '@/data/faq';
import { cn } from '@/utils/cn';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);
  const previewFaqs = FAQS.slice(0, 5);

  return (
    <section className="section-padding bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal direction="left" className="lg:col-span-5">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="Practical Answers Before Your First Visit"
              description="Clear guidance on appointment requests, hospital services, second opinions, and what to carry for your consultation."
            />
            <div className="mt-8">
              <Link
                to="/faq"
                className="btn-shimmer inline-flex items-center gap-2 rounded-lg border border-navy/20 bg-soft-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-navy transition hover:border-teal hover:text-teal"
              >
                <span>View All FAQs</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <div className="space-y-3 lg:col-span-7">
            {previewFaqs.map((faq, idx) => {
              const isOpen = openId === faq.id;
              return (
                <Reveal key={faq.id} delay={idx * 0.04}>
                  <SpotlightCard
                    spotlightColor="rgba(22, 124, 128, 0.1)"
                    className={cn(
                      'overflow-hidden rounded-2xl border transition-colors',
                      isOpen
                        ? 'border-teal/40 bg-soft-white shadow-sm'
                        : 'border-border-subtle bg-white hover:border-teal/25',
                    )}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      onClick={() => setOpenId((prev) => (prev === faq.id ? null : faq.id))}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-teal">
                          {faq.category}
                        </span>
                        <h3 className="mt-1 font-serif text-lg font-semibold text-navy">
                          {faq.question}
                        </h3>
                      </div>
                      <ChevronDown
                        className={cn(
                          'h-5 w-5 shrink-0 text-navy transition-transform duration-200',
                          isOpen && 'rotate-180 text-teal',
                        )}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${faq.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-5 text-sm leading-relaxed text-muted">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
