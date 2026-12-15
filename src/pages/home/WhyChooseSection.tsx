import {
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
} from 'lucide-react';
import { Reveal } from '@/components/animations/Reveal';
import { SpotlightCard } from '@/components/animations/SpotlightCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import { WHY_CHOOSE_FEATURES } from '@/data/hospital';

const ICON_MAP = {
  ShieldCheck,
  HeartHandshake,
  Stethoscope,
  Users,
  Sparkles,
} as const;

export function WhyChooseSection() {
  return (
    <section className="section-padding relative overflow-hidden bg-navy text-white">
      {/* Subtle Ambient Navy-Teal-Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-0 h-96 w-96 rounded-full bg-teal/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 bottom-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal direction="left" className="lg:col-span-4">
            <SectionHeading
              eyebrow="Why Choose Renatus"
              title="Focused Expertise Meets Calm Human Care."
              description="Designed so clinical rigour and genuine compassion reinforce one another at every stage of treatment."
              light
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
            {WHY_CHOOSE_FEATURES.map((item, idx) => {
              const Icon = ICON_MAP[item.iconName];
              return (
                <Reveal
                  key={item.id}
                  delay={idx * 0.06}
                  className={idx === 4 ? 'sm:col-span-2' : undefined}
                >
                  <SpotlightCard
                    spotlightColor="rgba(198, 165, 107, 0.16)"
                    enableTilt
                    maxTilt={3.5}
                    className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition hover:border-gold/40 hover:bg-white/[0.08]"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal/25 text-gold ring-1 ring-gold/25">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-serif text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/75">
                      {item.description}
                    </p>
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
