import { ArrowRight, BookOpen, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '@/components/common/SectionHeading';
import { FAQS } from '@/data/faq';
import { cn } from '@/utils/cn';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);
  const previewFaqs = FAQS.slice(0, 6);

  return (
    <section aria-labelledby="home-faq-heading" className="section-padding bg-soft-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              headingId="home-faq-heading"
              eyebrow="Patient Guidance & FAQs"
              title="Practical Answers Before Your First Visit"
              description="Clear guidance on appointment requests, OPD confirmation, reports to carry, billing documentation, and urgent-care steps."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/faq"
                className="inline-flex items-center gap-2 rounded-lg border border-navy/20 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-navy transition hover:border-teal hover:text-teal"
              >
                <span>View All FAQs</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/blogs"
                className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-teal transition hover:border-teal hover:text-navy"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Cancer Awareness Blogs</span>
              </Link>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {previewFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={cn(
                    'overflow-hidden rounded-2xl border transition-colors',
                    isOpen
                      ? 'border-teal/40 bg-white shadow-sm'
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
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div id={`faq-panel-${faq.id}`}>
                      <p className="border-t border-border-subtle/70 px-6 pb-5 pt-4 text-sm leading-relaxed text-muted">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
