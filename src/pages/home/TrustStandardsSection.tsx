import { motion, useReducedMotion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { Reveal } from '@/components/animations/Reveal';
import { SpotlightCard } from '@/components/animations/SpotlightCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import { TRUST_STANDARDS } from '@/data/hospital';

/**
 * Section 12: Trust Indicators.
 * Explicitly displays non-numeric verified trust commitments instead of inventing
 * unverified statistics or clinical counts.
 */
export function TrustStandardsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="section-padding bg-soft-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal direction="left" className="lg:col-span-5">
            <SectionHeading
              eyebrow="Standards & Accountability"
              title="Measured by Integrity, Never Guesswork."
              description="We publish only verified hospital performance statistics supplied directly by Renatus Cancer Centre. Until verified clinical metrics are added, our commitments stand transparently in view."
            />
            <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-gold/40 bg-white px-4 py-2.5 text-xs text-navy shadow-sm">
              <ShieldCheck className="h-4 w-4 shrink-0 text-teal" />
              <span>Zero invented numbers — verified hospital metrics pending integration</span>
            </div>
          </Reveal>

          <div className="space-y-5 lg:col-span-7">
            {TRUST_STANDARDS.map((item, idx) => (
              <Reveal key={item.id} direction="right" delay={idx * 0.08}>
                <SpotlightCard
                  spotlightColor="rgba(22, 124, 128, 0.12)"
                  className="rounded-2xl border border-border-subtle bg-white p-6 editorial-shadow hover:editorial-shadow-hover"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
                      {item.label}
                    </span>
                    <span className="rounded-full bg-soft-white px-3 py-1 text-[11px] font-medium text-navy">
                      Verified Care Principle
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.summary}</p>

                  {/* Animated non-numeric editorial alignment bar */}
                  <div
                    aria-hidden="true"
                    className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-soft-white"
                  >
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-navy via-teal to-gold"
                      initial={{ width: prefersReducedMotion ? `${item.accentProgress}%` : '0%' }}
                      whileInView={{ width: `${item.accentProgress}%` }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.9, delay: idx * 0.1, ease: 'easeOut' }}
                    />
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
