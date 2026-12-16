import { Compass, Eye, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { PageHero } from '@/components/common/PageHero';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { ABOUT_CONTENT } from '@/data/hospital';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { AppointmentCtaSection } from '@/pages/home/AppointmentCtaSection';

export default function MissionVisionPage() {
  useDocumentMeta({
    title: 'Mission & Vision | Renatus Cancer Centre',
    description:
      'Explore the mission, vision, and holistic patient-first principles guiding Renatus Cancer Centre in Pune.',
    canonicalPath: '/mission-and-vision',
  });

  return (
    <>
      <PageHero
        eyebrow="Purpose & Direction"
        title="Our Mission, Vision & Guiding Values."
        description="Delivering thoughtful cancer care in Pune where clinical precision, transparent communication, and holistic support converge."
        breadcrumbs={[
          { label: 'About Us', to: '/about' },
          { label: 'Mission & Vision' },
        ]}
      />

      <section className="section-padding bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Reveal direction="up">
              <div className="h-full rounded-2xl border border-border-subtle bg-soft-white p-8 editorial-shadow sm:p-10">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="mt-5 block text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-dark">
                  Our Mission
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-navy">
                  Compassion Backed by Clinical Clarity
                </h2>
                <p className="mt-4 text-base leading-[1.74] text-muted">
                  {ABOUT_CONTENT.mission}
                </p>
              </div>
            </Reveal>

            <Reveal direction="up" delay={90}>
              <div className="h-full rounded-2xl border border-navy/15 bg-navy p-8 text-white editorial-shadow sm:p-10">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal text-white">
                  <Eye className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="mt-5 block text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                  Our Vision
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-white">
                  A Trusted Sanctuary for Cancer Care in Pune
                </h2>
                <p className="mt-4 text-base leading-[1.74] text-white/85">
                  {ABOUT_CONTENT.vision}
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal direction="up" delay={120}>
            <div className="mt-12 grid grid-cols-1 items-center gap-10 rounded-2xl border border-border-subtle bg-soft-neutral/55 p-8 lg:grid-cols-12 lg:p-10">
              <div className="lg:col-span-6">
                <ResponsiveImage
                  src="/images/hero-consultation.jpg"
                  alt="Doctor guiding a patient and family through care options"
                  sizes="(min-width: 1024px) 560px, 95vw"
                  aspectClassName="aspect-[16/10]"
                  imgClassName="object-[50%_25%]"
                  className="rounded-xl"
                />
              </div>
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-teal-dark">
                  <Sparkles className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                  <span>Our Approach</span>
                </span>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-navy sm:text-3xl">
                  Coordinated Care Around Every Family
                </h3>
                <p className="mt-3 text-sm leading-[1.72] text-muted sm:text-base">
                  {ABOUT_CONTENT.approach}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/treatments"
                    className="btn-press inline-flex min-h-[42px] items-center rounded-lg bg-navy px-5 py-2.5 text-xs font-medium text-white hover:bg-teal"
                  >
                    Explore Treatments
                  </Link>
                  <Link
                    to="/experts"
                    className="btn-press inline-flex min-h-[42px] items-center rounded-lg border border-border-subtle bg-white px-5 py-2.5 text-xs font-medium text-navy hover:border-teal"
                  >
                    View Our Experts
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <AppointmentCtaSection />
    </>
  );
}
