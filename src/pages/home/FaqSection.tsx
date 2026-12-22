import { ArrowRight, BookOpen, ChevronDown, Phone } from 'lucide-react';
import type { CSSProperties } from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { FAQS } from '@/data/faq';
import { HOSPITAL_INFO } from '@/data/hospital';
import { cn } from '@/utils/cn';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);
  const previewFaqs = FAQS.slice(0, 6);

  return (
    <section aria-labelledby="home-faq-heading" className="section-padding scroll-mt-24 bg-soft-neutral/55">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal direction="up" className="lg:col-span-5">
            <SectionHeading
              headingId="home-faq-heading"
              eyebrow="Patient Guidance & FAQs"
              title="Practical Answers Before Your First Visit"
              description="Clear guidance on appointment requests, OPD confirmation, reports to carry, billing documentation, and urgent-care steps."
            />

            <div className="mt-6 rounded-xl border border-border-subtle bg-white p-4 sm:p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-dark">
                Direct Care Guidance
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                Need immediate clarification regarding consultation schedules or prior records? Call{' '}
                <a
                  href={HOSPITAL_INFO.phoneHref}
                  className="inline-flex items-center gap-1 font-semibold text-navy underline hover:text-teal-dark"
                >
                  <Phone className="h-3 w-3 text-teal-dark" aria-hidden="true" />
                  <span>{HOSPITAL_INFO.phoneDisplay}</span>
                </a>
                .
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/faq"
                className="btn-press group inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-navy px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-teal"
              >
                <span>View All FAQs</span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-gold transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                to="/blogs"
                className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border-subtle bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-teal-dark hover:border-teal hover:text-navy"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Cancer Awareness Blogs</span>
              </Link>
            </div>
          </Reveal>

          <Reveal direction="up" delay={90} className="renatus-stagger-parent space-y-3 lg:col-span-7">
            {previewFaqs.map((faq, idx) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  style={{ '--stagger-idx': idx } as CSSProperties}
                  className={cn(
                    'renatus-stagger-item overflow-hidden rounded-2xl border bg-white transition-all duration-250',
                    isOpen
                      ? 'border-teal/45 border-l-4 border-l-teal editorial-shadow'
                      : 'border-border-subtle hover:border-teal/30',
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    onClick={() => setOpenId((prev) => (prev === faq.id ? null : faq.id))}
                    className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <div className="min-w-0 flex-1">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-dark">
                        {faq.category}
                      </span>
                      <h3 className="mt-1 font-serif text-[clamp(1rem,0.95rem+0.25vw,1.125rem)] font-semibold leading-snug text-navy">
                        {faq.question}
                      </h3>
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
                    id={`faq-panel-${faq.id}`}
                    className="renatus-accordion-panel"
                    data-open={isOpen ? 'true' : 'false'}
                    aria-hidden={!isOpen}
                  >
                    <div className="renatus-accordion-inner">
                      <p className="text-fluid-body border-t border-border-subtle/75 px-4 pb-4 pt-3.5 leading-[1.72] text-muted sm:px-6 sm:pb-5 sm:pt-4">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
