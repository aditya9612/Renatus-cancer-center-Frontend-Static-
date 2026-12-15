import { ArrowRight, CheckCircle2, Compass, HeartHandshake, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { SpotlightCard } from '@/components/animations/SpotlightCard';
import { TiltFrame } from '@/components/animations/TiltFrame';
import { PageHero } from '@/components/common/PageHero';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ABOUT_CONTENT } from '@/data/hospital';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { AppointmentCtaSection } from '@/pages/home/AppointmentCtaSection';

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
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal direction="left" className="lg:col-span-6">
              <TiltFrame maxTilt={3}>
                <div className="overflow-hidden rounded-2xl editorial-shadow">
                  <ResponsiveImage
                    src="/images/facility-reception.jpg"
                    alt="Renatus Cancer Centre calm architectural interior (illustrative placeholder)"
                    aspectClassName="aspect-[16/10]"
                  />
                </div>
              </TiltFrame>
              <p className="mt-3 text-xs text-muted">
                Illustrative hospital interior placeholder until official Pune photographs are added.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <SectionHeading
                eyebrow="Our Philosophy"
                title="Medical Rigour Without Losing Human Warmth"
                description={ABOUT_CONTENT.approach}
              />

              <ul className="mt-7 space-y-3">
                {ABOUT_CONTENT.whyChoosePoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-ink">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/mission-and-vision"
                  className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-white transition hover:bg-teal"
                >
                  <span>Read Mission & Vision</span>
                  <ArrowRight className="h-4 w-4 text-gold" />
                </Link>
                <Link
                  to="/facilities"
                  className="inline-flex items-center gap-2 rounded-lg border border-navy/20 bg-soft-white px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-navy transition hover:border-teal"
                >
                  <span>View Facilities</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-padding bg-soft-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Three Core Commitments"
              title="How We Support Patients & Families"
              align="center"
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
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
              <Reveal key={card.title} delay={idx * 0.08}>
                <SpotlightCard
                  spotlightColor="rgba(22, 124, 128, 0.12)"
                  enableTilt
                  maxTilt={3}
                  className="h-full rounded-2xl border border-border-subtle bg-white p-7 editorial-shadow hover:editorial-shadow-hover"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10 text-teal">
                    <card.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-navy">{card.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{card.body}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AppointmentCtaSection />
    </>
  );
}
