import { CalendarCheck, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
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
    image: prevention.image,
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
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <Reveal direction="curtain" className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-border-subtle editorial-shadow">
                <ResponsiveImage
                  src={prevention.image}
                  alt={prevention.imageAlt}
                  sizes="(min-width: 1024px) 580px, 95vw"
                  aspectClassName="aspect-[16/10]"
                  priority
                />
              </div>
            </Reveal>

            <Reveal direction="up" delay={80} className="lg:col-span-6">
              <SectionHeading
                eyebrow="Proactive Care"
                title="Informed Steps Without Needless Fear"
                description="Preventive conversations help you understand personal risk factors, age-appropriate screening schedules, and realistic everyday habits that safeguard long-term wellbeing."
              />

              <ul className="mt-6 space-y-3 border-t border-border-subtle pt-6">
                {prevention.keyFocusAreas.map((item) => (
                  <li key={item} className="text-fluid-body flex items-start gap-3 leading-relaxed text-ink">
                    <CheckCircle2 className="mt-1 h-4.5 w-4.5 shrink-0 text-teal-dark" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/book-appointment?department=Cancer%20Prevention"
                  className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-navy px-6 py-3 text-xs font-medium uppercase tracking-[0.12em] text-white hover:bg-teal"
                >
                  <CalendarCheck className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>Book Screening Consultation</span>
                </Link>
                <Link
                  to="/blogs"
                  className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border-subtle bg-soft-white px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-navy hover:border-teal"
                >
                  <span>Read Awareness Articles</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-padding bg-soft-neutral/55">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="up">
            <SectionHeading
              eyebrow="Three Pillars of Prevention"
              title="Practical Awareness for Individuals & Families"
              align="center"
            />
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 md:grid-cols-3 lg:gap-7">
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
              <Reveal key={card.title} direction="up" delay={idx * 70} className="h-full">
                <div className="h-full rounded-2xl border border-border-subtle bg-white p-5 editorial-shadow transition-all duration-300 hover:border-teal/35 hover:editorial-shadow-hover sm:p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-teal/20 bg-soft-white text-teal-dark">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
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
