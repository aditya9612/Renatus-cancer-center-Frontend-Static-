import { CalendarCheck, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { SpotlightCard } from '@/components/animations/SpotlightCard';
import { TiltFrame } from '@/components/animations/TiltFrame';
import { PageHero } from '@/components/common/PageHero';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { SectionHeading } from '@/components/common/SectionHeading';
import { TREATMENT_BY_ID } from '@/data/treatments';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { AppointmentCtaSection } from '@/pages/home/AppointmentCtaSection';

export default function CancerPreventionPage() {
  const prevention = TREATMENT_BY_ID['cancer-prevention'];

  useDocumentMeta({
    title: 'Cancer Prevention & Screening Guidance | Renatus Cancer Centre',
    description:
      'Proactive cancer prevention awareness, routine screening conversations, and healthy lifestyle guidance at Renatus Cancer Centre, Pune.',
    canonicalPath: '/cancer-prevention',
  });

  return (
    <>
      <PageHero
        eyebrow="Preventive Oncology"
        title="Cancer Prevention & Early Detection Awareness"
        description={prevention.overview}
        breadcrumbs={[{ label: 'Cancer Prevention' }]}
      />

      <section className="section-padding bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal direction="left" className="lg:col-span-6">
              <TiltFrame maxTilt={3}>
                <div className="overflow-hidden rounded-2xl editorial-shadow">
                  <ResponsiveImage
                    src={prevention.image}
                    alt={prevention.imageAlt}
                    aspectClassName="aspect-[16/10]"
                  />
                </div>
              </TiltFrame>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <SectionHeading
                eyebrow="Proactive Care"
                title="Informed Steps Without Needless Fear"
                description="Preventive conversations help you understand personal risk factors, age-appropriate screening schedules, and realistic everyday habits that safeguard long-term wellbeing."
              />

              <ul className="mt-6 space-y-3">
                {prevention.keyFocusAreas.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-ink">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/book-appointment?department=Cancer%20Prevention"
                  className="inline-flex items-center gap-2 rounded-lg bg-navy px-6 py-3 text-xs font-medium uppercase tracking-[0.12em] text-white transition hover:bg-teal"
                >
                  <CalendarCheck className="h-4 w-4 text-gold" />
                  <span>Book Screening Consultation</span>
                </Link>
                <Link
                  to="/blogs"
                  className="inline-flex items-center gap-2 rounded-lg border border-navy/20 bg-soft-white px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-navy transition hover:border-teal"
                >
                  <span>Read Awareness Articles</span>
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
              eyebrow="Three Pillars of Prevention"
              title="Practical Awareness for Individuals & Families"
              align="center"
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
            {[
              {
                title: 'Age-Appropriate Screening',
                body: 'Guided discussion on breast self-awareness, clinical examinations, and timely imaging based on individual and family history.',
              },
              {
                title: 'Nutrition & Daily Balance',
                body: 'Evidence-informed dietary balance, fibre-rich home cooking, physical movement, and healthy weight stewardship.',
              },
              {
                title: 'Early Symptom Evaluation',
                body: 'Encouraging prompt outpatient review of persistent lumps, unexplained changes, or family risk questions rather than delaying out of anxiety.',
              },
            ].map((card, idx) => (
              <Reveal key={card.title} delay={idx * 0.08}>
                <SpotlightCard
                  spotlightColor="rgba(22, 124, 128, 0.12)"
                  enableTilt
                  maxTilt={3}
                  className="h-full rounded-2xl border border-border-subtle bg-white p-7 editorial-shadow hover:editorial-shadow-hover"
                >
                  <ShieldCheck className="h-7 w-7 text-teal" />
                  <h3 className="mt-4 font-serif text-xl font-semibold text-navy">{card.title}</h3>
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
