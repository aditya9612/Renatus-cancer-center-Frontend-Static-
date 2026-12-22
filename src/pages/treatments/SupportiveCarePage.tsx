import { Activity, Brain, CalendarCheck, CheckCircle2, Utensils } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { PageHero } from '@/components/common/PageHero';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { TREATMENT_BY_ID } from '@/data/treatments';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { AppointmentCtaSection } from '@/pages/home/AppointmentCtaSection';

const SUPPORTIVE_PILLARS = [
  {
    id: 'nutrition',
    anchor: 'nutrition',
    icon: Utensils,
    data: TREATMENT_BY_ID.nutrition,
  },
  {
    id: 'mental-health',
    anchor: 'mental-health',
    icon: Brain,
    data: TREATMENT_BY_ID['mental-health'],
  },
  {
    id: 'physiotherapy',
    anchor: 'physiotherapy',
    icon: Activity,
    data: TREATMENT_BY_ID.physiotherapy,
  },
];

export default function SupportiveCarePage() {
  useDocumentMeta({
    title: 'Nutrition, Mental Health & Physiotherapy | Renatus Cancer Centre',
    description:
      'Holistic supportive oncology care at Renatus Cancer Centre: clinical oncology nutrition, confidential mental health counselling, and oncology physiotherapy.',
    canonicalPath: '/treatments/nutrition-and-supportive-care',
  });

  return (
    <>
      <PageHero
        eyebrow="Holistic Oncology Support"
        title="Nutrition, Mental Health & Physiotherapy"
        description="Healing extends well beyond medications or surgery. Our integrated supportive disciplines protect nourishment, emotional steadiness, and everyday physical mobility."
        breadcrumbs={[
          { label: 'Treatments', to: '/treatments' },
          { label: 'Nutrition & Supportive Care' },
        ]}
      />

      <div className="border-b border-border-subtle bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
            Jump to Service:
          </span>
          {SUPPORTIVE_PILLARS.map((pillar) => (
            <a
              key={pillar.id}
              href={`#${pillar.anchor}`}
              className="btn-press inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-border-subtle bg-soft-white px-4 py-2 text-xs font-medium text-navy hover:border-teal hover:text-teal-dark"
            >
              <pillar.icon className="h-3.5 w-3.5 text-teal-dark" aria-hidden="true" />
              <span>{pillar.data.title}</span>
            </a>
          ))}
        </div>
      </div>

      <section className="section-padding bg-soft-white">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:space-y-11 sm:px-6 lg:px-8">
          {SUPPORTIVE_PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.id} direction="up" delay={idx * 60}>
              <div className="rounded-2xl border border-border-subtle bg-white p-5 editorial-shadow sm:p-8 lg:p-9">
                <article
                  id={pillar.anchor}
                  className="scroll-mt-28 grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-9"
                >
                  <div className={idx % 2 === 1 ? 'lg:order-2 lg:col-span-5' : 'lg:col-span-5'}>
                    <ResponsiveImage
                      src={pillar.data.image}
                      alt={pillar.data.imageAlt}
                      sizes="(min-width: 1024px) 460px, 95vw"
                      aspectClassName="aspect-[4/3]"
                      className="rounded-xl"
                      imgClassName="object-[50%_22%]"
                    />
                  </div>

                  <div className={idx % 2 === 1 ? 'lg:order-1 lg:col-span-7' : 'lg:col-span-7'}>
                    <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-teal-dark">
                      <pillar.icon className="h-4 w-4" aria-hidden="true" />
                      <span>Supportive Oncology Discipline</span>
                    </div>
                    <h2 className="text-fluid-section-h2 mt-2 font-serif font-semibold leading-tight text-navy">
                      {pillar.data.title}
                    </h2>
                    <p className="text-fluid-lead mt-3 max-w-[64ch] leading-[1.72] text-muted">
                      {pillar.data.overview}
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {pillar.data.keyFocusAreas.map((area) => (
                        <div key={area} className="flex items-start gap-2 text-[13px] leading-relaxed text-ink">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" aria-hidden="true" />
                          <span>{area}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6">
                      <Link
                        to={`/book-appointment?department=${encodeURIComponent(pillar.data.title)}`}
                        className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-navy px-5 py-2.5 text-xs font-medium text-white hover:bg-teal"
                      >
                        <CalendarCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        <span>Request {pillar.data.title} Session</span>
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <AppointmentCtaSection />
    </>
  );
}
