import {
  ArrowRight,
  CalendarCheck,
  ClipboardList,
  Compass,
  FileSearch,
  HeartHandshake,
  Phone,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import type { CSSProperties } from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { FINANCIAL_GUIDANCE, HOSPITAL_INFO, PATIENT_JOURNEY_STEPS } from '@/data/hospital';
import { useInView } from '@/hooks/useInView';
import { useSpotlightPointer } from '@/hooks/useSpotlight';
import { cn } from '@/utils/cn';

const JOURNEY_ICONS = [
  Stethoscope,
  FileSearch,
  Compass,
  HeartHandshake,
  CalendarCheck,
] as const;

/* ─── Teal Arrow Connector ──────────────────────────────────────────────── */
interface ConnectorProps {
  visible: boolean;
  delay: number;
}

function JourneyConnector({ visible, delay }: ConnectorProps) {
  return (
    <div
      aria-hidden="true"
      className="journey-connector-wrap"
      style={{ '--connector-delay': `${delay}ms` } as CSSProperties}
      data-visible={visible ? 'true' : 'false'}
    >
      {/* Horizontal track line */}
      <div className="journey-connector-line" />
      {/* Arrowhead */}
      <div className="journey-connector-arrow" />
    </div>
  );
}

/* ─── Single step card ──────────────────────────────────────────────────── */
interface StepCardProps {
  item: (typeof PATIENT_JOURNEY_STEPS)[number];
  idx: number;
  isActive: boolean;
  isCompleted: boolean;
  onClick: () => void;
}

function StepCard({ item, idx, isActive, isCompleted, onClick }: StepCardProps) {
  const { onPointerMove } = useSpotlightPointer<HTMLButtonElement>();
  const StepIcon = JOURNEY_ICONS[idx] ?? Stethoscope;

  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onClick}
      onPointerMove={onPointerMove}
      style={{ '--stagger-idx': idx } as CSSProperties}
      className={cn(
        'renatus-stagger-item renatus-spotlight-card group flex h-full w-full flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal',
        isActive
          ? 'border-teal bg-soft-white editorial-shadow hover:-translate-y-0.5 hover:editorial-shadow-hover'
          : 'border-border-subtle bg-white hover:-translate-y-0.5 hover:border-teal/40 hover:bg-soft-white/60 hover:editorial-shadow',
      )}
    >
      <div>
        {/* Icon row */}
        <div className="flex items-center justify-between">
          <span
            className={cn(
              'renatus-icon-enter inline-flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-105',
              isActive
                ? 'bg-navy text-gold shadow-sm'
                : isCompleted
                  ? 'bg-teal/12 text-teal-dark'
                  : 'bg-soft-neutral text-navy group-hover:bg-teal/10 group-hover:text-teal-dark',
            )}
          >
            <StepIcon className="h-4 w-4" aria-hidden="true" />
          </span>
          <span
            className={cn(
              'font-serif text-sm font-semibold tabular-nums transition-colors duration-200',
              isActive ? 'text-teal-dark' : 'text-muted',
            )}
          >
            {item.step}
          </span>
        </div>

        {/* Step label */}
        <h3 className="mt-3 font-serif text-[clamp(0.98rem,0.92rem+0.25vw,1.08rem)] font-semibold leading-snug text-navy">{item.title}</h3>
        <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{item.summary}</p>
      </div>

      {/* Active indicator pip */}
      <div
        className={cn(
          'mt-3 h-0.5 w-full rounded-full transition-all duration-300',
          isActive ? 'bg-teal opacity-100' : 'bg-transparent opacity-0',
        )}
      />
    </button>
  );
}

/* ─── Section ───────────────────────────────────────────────────────────── */
export function PatientJourneySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { ref: journeyRef, inView: journeyInView } = useInView<HTMLDivElement>();
  const activeStep = PATIENT_JOURNEY_STEPS[activeIndex];

  return (
    <section
      aria-labelledby="patient-journey-heading"
      className="section-padding scroll-mt-24 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <SectionHeading
            headingId="patient-journey-heading"
            eyebrow="Patient Journey & Preparation"
            title="Guided Step by Step, Never Left Guessing"
            description="From your initial consultation through evaluation, treatment planning, and recovery, each stage follows a calm, transparent pathway."
            align="center"
          />
        </Reveal>

        <div
          ref={journeyRef}
          data-visible={journeyInView ? 'true' : 'false'}
          className="renatus-stagger-parent mt-9"
        >
          {/* ── Desktop 5-Step Timeline with Teal Arrow Connectors ─────────── */}
          <div className="hidden lg:block">
            {/* Cards + connectors in a single flex row */}
            <div
              role="group"
              aria-label="Patient journey steps"
              className="flex items-stretch gap-0"
            >
              {PATIENT_JOURNEY_STEPS.map((item, idx) => {
                const isActive = idx === activeIndex;
                const isCompleted = idx < activeIndex;
                const isLast = idx === PATIENT_JOURNEY_STEPS.length - 1;

                return (
                  <div
                    key={item.step}
                    className="journey-step-slot"
                  >
                    {/* Card */}
                    <StepCard
                      item={item}
                      idx={idx}
                      isActive={isActive}
                      isCompleted={isCompleted}
                      onClick={() => setActiveIndex(idx)}
                    />

                    {/* Connector after every card except the last */}
                    {!isLast && (
                      <JourneyConnector
                        visible={journeyInView}
                        delay={idx * 90 + 300}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── Mobile & Tablet Vertical Accordion ──────────────────────────── */}
          <div className="space-y-2.5 lg:hidden" role="group" aria-label="Patient journey steps">
            {PATIENT_JOURNEY_STEPS.map((item, idx) => {
              const isActive = idx === activeIndex;
              const isLast = idx === PATIENT_JOURNEY_STEPS.length - 1;
              const StepIcon = JOURNEY_ICONS[idx] ?? Stethoscope;

              return (
                <div key={item.step}>
                  <div
                    style={{ '--stagger-idx': idx } as CSSProperties}
                    className={cn(
                      'renatus-stagger-item rounded-2xl border transition-colors duration-250',
                      isActive
                        ? 'border-teal bg-soft-white editorial-shadow'
                        : 'border-border-subtle bg-white',
                    )}
                  >
                    <button
                      type="button"
                      aria-expanded={isActive}
                      onClick={() => setActiveIndex(idx)}
                      className="flex w-full items-start gap-3.5 p-4 text-left"
                    >
                      <span
                        className={cn(
                          'renatus-icon-enter flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-250',
                          isActive ? 'bg-navy text-gold' : 'bg-soft-neutral text-navy',
                        )}
                      >
                        <StepIcon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-serif text-base font-semibold text-navy">
                            {item.title}
                          </h3>
                          <span className="font-serif text-xs font-semibold tabular-nums text-teal-dark">
                            {item.step}
                          </span>
                        </div>
                        <p className="mt-1 text-[13px] leading-relaxed text-muted">{item.summary}</p>
                      </div>
                    </button>

                    <div
                      className="renatus-accordion-panel"
                      data-open={isActive ? 'true' : 'false'}
                      aria-hidden={!isActive}
                    >
                      <div className="renatus-accordion-inner">
                        <p className="border-t border-border-subtle/70 px-4 pb-4 pt-3 text-[14.5px] leading-[1.68] text-ink">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Mobile vertical connector between steps */}
                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="journey-connector-mobile"
                      data-visible={journeyInView ? 'true' : 'false'}
                      style={
                        { '--connector-delay': `${idx * 90 + 300}ms` } as CSSProperties
                      }
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* ── Active Step Detail Panel (Desktop) ──────────────────────────── */}
          <div
            key={activeStep.step}
            className="renatus-filter-enter mt-5 hidden rounded-2xl border border-border-subtle border-l-4 border-l-teal bg-soft-white p-5 lg:flex lg:items-center lg:justify-between lg:gap-8"
          >
            <div className="max-w-3xl" aria-live="polite">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-dark">
                Stage {activeStep.step} · {activeStep.title}
              </span>
              <p className="text-fluid-body mt-1.5 leading-relaxed text-navy">{activeStep.detail}</p>
            </div>

            <Link
              to="/book-appointment"
              className="btn-press inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-lg bg-navy px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-white hover:bg-teal"
            >
              <span>Request Consultation</span>
              <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
            </Link>
          </div>

          {/* ── Practical Prep & Billing Cards ──────────────────────────────── */}
          <Reveal
            direction="up"
            delay={80}
            className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2"
          >
            <div className="rounded-2xl border border-border-subtle bg-soft-neutral/55 p-5 sm:p-6">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-teal-dark">
                <ClipboardList className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>What to Bring for Your First Visit</span>
              </div>
              <p className="text-fluid-body mt-2.5 leading-relaxed text-ink">
                Carry prior blood reports, imaging films/CDs (ultrasound, mammography, CT, PET, or
                MRI), biopsy/pathology summaries, and your current medication list so specialists
                can evaluate everything thoroughly.
              </p>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-soft-neutral/55 p-5 sm:p-6">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-teal-dark">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{FINANCIAL_GUIDANCE.title}</span>
              </div>
              <p className="text-fluid-body mt-2.5 leading-relaxed text-ink">
                {FINANCIAL_GUIDANCE.summary}
              </p>
              <a
                href={HOSPITAL_INFO.phoneHref}
                className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-navy underline transition-colors hover:text-teal-dark"
              >
                <Phone className="h-3.5 w-3.5 text-teal-dark" aria-hidden="true" />
                <span>Call Reception: {HOSPITAL_INFO.phoneDisplay}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
