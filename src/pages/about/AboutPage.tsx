import {
  ArrowRight,
  CheckCircle2,
  Compass,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { PageHero } from '@/components/common/PageHero';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ABOUT_CONTENT, WHY_CHOOSE_FEATURES } from '@/data/hospital';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { AppointmentCtaSection } from '@/pages/home/AppointmentCtaSection';

const PILLAR_ICONS = {
  ShieldCheck,
  HeartHandshake,
  Stethoscope,
  Users,
  Sparkles,
} as const;

export default function AboutPage() {
  useDocumentMeta({
    title: 'About Us | Renatus Cancer Centre',
    description:
      'Discover Renatus Cancer Centre in Pune—bringing together medical oncology, breast care, cancer prevention, nutrition, mental health, and physiotherapy.',
    canonicalPath: '/about',
  });

  return (
    <>
      <PageHero
        eyebrow="About Renatus Cancer Centre"
        title="Compassionate Oncology Built on Trust and Clarity."
        description={ABOUT_CONTENT.intro}
        breadcrumbs={[{ label: 'About Us' }]}
      />

      <section className="section-padding bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <Reveal direction="curtain" className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-border-subtle editorial-shadow">
                <ResponsiveImage
                  src="/images/facility-reception.jpg"
                  alt="Renatus Cancer Centre reception atrium in warm natural daylight"
                  sizes="(min-width: 1024px) 580px, 95vw"
                  aspectClassName="aspect-[16/10]"
                  priority
                />
              </div>
            </Reveal>

            <Reveal direction="up" delay={80} className="lg:col-span-6">
              <SectionHeading
                eyebrow="Our Philosophy"
                title="Medical Rigour Without Losing Human Warmth"
                description={ABOUT_CONTENT.approach}
              />

              <ul className="mt-7 space-y-3 border-t border-border-subtle pt-6">
                {ABOUT_CONTENT.whyChoosePoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-ink">
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-teal-dark" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/mission-and-vision"
                  className="btn-press group inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-navy px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-white hover:bg-teal"
                >
                  <span>Read Mission &amp; Vision</span>
                  <ArrowRight
                    className="h-4 w-4 text-gold transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  to="/facilities"
                  className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border-subtle bg-soft-white px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-navy hover:border-teal"
                >
                  <span>View Facilities</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-padding border-t border-border-subtle bg-soft-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="up">
            <SectionHeading
              eyebrow="Pillars of Care"
              title="Care Beyond Treatment. Designed Around People."
              description="At Renatus Cancer Centre in Pune, we bring together medical oncology, dedicated breast cancer and breast surgery pathways, preventive screening guidance, and multidisciplinary supportive care in a calm, accessible environment."
              align="center"
            />
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 md:grid-cols-2 lg:gap-6">
            {WHY_CHOOSE_FEATURES.slice(0, 4).map((pillar, idx) => {
              const PillarIcon = PILLAR_ICONS[pillar.iconName];
              return (
                <Reveal key={pillar.id} direction="up" delay={idx * 65} className="h-full">
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-border-subtle bg-white p-5 editorial-shadow transition-all duration-300 hover:border-teal/35 hover:editorial-shadow-hover sm:p-7">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-teal/20 bg-soft-white text-teal-dark">
                      <PillarIcon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-serif text-[clamp(1.1rem,1.02rem+0.35vw,1.25rem)] font-semibold text-navy">{pillar.title}</h3>
                      <p className="text-fluid-body mt-2 leading-relaxed text-muted">{pillar.description}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding border-t border-border-subtle bg-soft-neutral/55">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="up">
            <SectionHeading
              eyebrow="Three Core Commitments"
              title="How We Support Patients & Families"
              align="center"
            />
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 md:grid-cols-3 lg:gap-7">
            {[
              {
                icon: ShieldCheck,
                title: 'Verified Clinical Pathways',
                body: 'Focused medical oncology, breast care, and breast surgery protocols coordinated calmly with patients and caregivers.',
              },
              {
                icon: Compass,
                title: 'Guided Decision Making',
                body: 'Every scan, pathology finding, and treatment option is explained in everyday language with clear next steps.',
              },
              {
                icon: HeartHandshake,
                title: 'Integrated Supportive Care',
                body: 'Nutrition, mental health counselling, and oncology physiotherapy are accessible right alongside medical therapy.',
              },
            ].map((card, idx) => (
              <Reveal key={card.title} direction="up" delay={idx * 70} className="h-full">
                <div className="h-full rounded-2xl border border-border-subtle bg-white p-5 editorial-shadow transition-all duration-300 hover:border-teal/35 hover:editorial-shadow-hover sm:p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-teal/20 bg-soft-white text-teal-dark">
                    <card.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-[clamp(1.1rem,1.02rem+0.35vw,1.25rem)] font-semibold text-navy sm:mt-5">{card.title}</h3>
                  <p className="text-fluid-body mt-2 leading-relaxed text-muted">{card.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AppointmentCtaSection />
    </>
  );
}
