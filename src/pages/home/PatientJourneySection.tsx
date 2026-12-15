import { ArrowRight, ClipboardList, Phone, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '@/components/common/SectionHeading';
import { FINANCIAL_GUIDANCE, HOSPITAL_INFO, PATIENT_JOURNEY_STEPS } from '@/data/hospital';
import { cn } from '@/utils/cn';

export function PatientJourneySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = PATIENT_JOURNEY_STEPS[activeIndex];

  return (
    <section aria-labelledby="patient-journey-heading" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headingId="patient-journey-heading"
          eyebrow="Patient Journey & Preparation"
          title="Guided Step by Step, Never Left Guessing"
          description="From your initial consultation through evaluation, treatment planning, and recovery, each stage follows a calm, transparent pathway."
          align="center"
        />

        <div className="mt-12">
          <div className="hidden lg:grid lg:grid-cols-5 lg:gap-4" role="group" aria-label="Patient journey steps">
            {PATIENT_JOURNEY_STEPS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    'flex h-full flex-col justify-between rounded-2xl border p-5 text-left transition-all',
                    isActive
                      ? 'border-teal bg-soft-white shadow-sm'
                      : 'border-border-subtle bg-white hover:border-teal/40',
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={cn(
                          'font-serif text-lg font-semibold',
                          isActive ? 'text-teal' : 'text-navy',
                        )}
                      >
                        {item.step}
                      </span>
                      <span
                        className={cn(
                          'h-2.5 w-2.5 rounded-full',
                          isActive ? 'bg-teal' : 'bg-border-subtle',
                        )}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-3 font-serif text-lg font-semibold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.summary}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="space-y-3 lg:hidden" role="group" aria-label="Patient journey steps">
            {PATIENT_JOURNEY_STEPS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  aria-expanded={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    'flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition',
                    isActive
                      ? 'border-teal bg-soft-white shadow-sm'
                      : 'border-border-subtle bg-white',
                  )}
                >
                  <span
                    className={cn(
                      'flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-serif text-sm font-semibold',
                      isActive ? 'bg-teal text-white' : 'bg-soft-white text-navy',
                    )}
                  >
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-navy">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{item.summary}</p>
                    {isActive && (
                      <p className="mt-3 text-sm leading-relaxed text-ink">{item.detail}</p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Step Detail Panel (Desktop) */}
          <div className="mt-6 hidden rounded-2xl border border-border-subtle bg-soft-white p-7 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-3xl" aria-live="polite">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">
                Stage {activeStep.step} · {activeStep.title}
              </span>
              <p className="mt-2 text-base leading-relaxed text-navy">{activeStep.detail}</p>
            </div>

            <Link
              to="/book-appointment"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-navy px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-white transition hover:bg-teal"
            >
              <span>Request Consultation</span>
              <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
            </Link>
          </div>

          {/* Practical Visit Preparation & Billing Transparency Cards */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border-subtle bg-soft-white p-6">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-teal">
                <ClipboardList className="h-4 w-4" aria-hidden="true" />
                <span>What to Bring for Your First Visit</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-ink">
                Carry prior blood reports, imaging films/CDs (ultrasound, mammography, CT, PET, or
                MRI), biopsy/pathology summaries, and your current medication list so specialists
                can evaluate everything thoroughly.
              </p>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-soft-white p-6">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-teal">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{FINANCIAL_GUIDANCE.title}</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-ink">
                {FINANCIAL_GUIDANCE.summary}
              </p>
              <a
                href={HOSPITAL_INFO.phoneHref}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-navy underline hover:text-teal"
              >
                <Phone className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                <span>Call Reception: {HOSPITAL_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
