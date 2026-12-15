import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PulseDot } from '@/components/animations/PulseDot';
import { Reveal } from '@/components/animations/Reveal';
import { SpotlightCard } from '@/components/animations/SpotlightCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import { PATIENT_JOURNEY_STEPS } from '@/data/hospital';
import { cn } from '@/utils/cn';

export function PatientJourneySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeStep = PATIENT_JOURNEY_STEPS[activeIndex];
  const progressPercent = ((activeIndex + 1) / PATIENT_JOURNEY_STEPS.length) * 100;

  return (
    <section className="section-padding bg-soft-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Patient Journey"
            title="Guided Step by Step, Never Left Guessing"
            description="From your initial consultation through recovery and long-term follow-up, each milestone follows a calm, transparent pathway."
            align="center"
          />
        </Reveal>

        {/* Animated Progress Track */}
        <div className="mt-14">
          <div className="hidden lg:block">
            <div className="relative mb-6 h-1.5 w-full overflow-hidden rounded-full bg-white">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-navy via-teal to-gold"
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <div className="grid grid-cols-5 gap-4">
              {PATIENT_JOURNEY_STEPS.map((item, idx) => {
                const isActive = idx === activeIndex;
                const isPast = idx < activeIndex;
                return (
                  <Reveal key={item.step} delay={idx * 0.05}>
                    <SpotlightCard
                      spotlightColor={isActive ? 'rgba(22, 124, 128, 0.16)' : 'rgba(198, 165, 107, 0.12)'}
                      className={cn(
                        'h-full rounded-2xl border transition-all',
                        isActive
                          ? 'border-teal bg-white shadow-md'
                          : 'border-border-subtle bg-white/70 hover:border-teal/35 hover:bg-white',
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className="flex h-full w-full flex-col justify-between p-5 text-left"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span
                              className={cn(
                                'font-serif text-lg font-semibold',
                                isActive ? 'text-teal' : isPast ? 'text-navy' : 'text-muted',
                              )}
                            >
                              {item.step}
                            </span>
                            {isActive ? (
                              <PulseDot sizeClassName="h-2.5 w-2.5" colorClassName="bg-teal text-teal" />
                            ) : (
                              <span
                                className={cn(
                                  'h-2.5 w-2.5 rounded-full transition-colors',
                                  isPast ? 'bg-gold' : 'bg-border-subtle',
                                )}
                              />
                            )}
                          </div>
                          <h3 className="mt-3 font-serif text-lg font-semibold text-navy">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.summary}</p>
                        </div>
                      </button>
                    </SpotlightCard>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Mobile & Tablet Vertical Timeline */}
          <div className="space-y-4 lg:hidden">
            {PATIENT_JOURNEY_STEPS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    'flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition',
                    isActive
                      ? 'border-teal bg-white shadow-sm'
                      : 'border-border-subtle bg-white/70',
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
          <div className="mt-8 hidden rounded-2xl border border-border-subtle bg-white p-8 editorial-shadow lg:flex lg:items-center lg:justify-between lg:gap-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.step}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-3xl"
              >
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-teal">
                  <PulseDot sizeClassName="h-1.5 w-1.5" colorClassName="bg-teal text-teal" />
                  <span>
                    Stage {activeStep.step} · {activeStep.title}
                  </span>
                </span>
                <p className="mt-2.5 text-base leading-relaxed text-navy">{activeStep.detail}</p>
              </motion.div>
            </AnimatePresence>

            <Link
              to="/book-appointment"
              className="btn-shimmer inline-flex shrink-0 items-center gap-2 rounded-lg bg-navy px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-white transition hover:bg-teal"
            >
              <span>Start With a Consultation</span>
              <ArrowRight className="h-4 w-4 text-gold" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
