import { Compass, Eye, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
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
            <div className="h-full rounded-2xl border border-border-subtle bg-soft-white p-8 sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold">
                <Compass className="h-6 w-6" aria-hidden="true" />
              </div>
              <span className="mt-5 block text-xs font-semibold uppercase tracking-[0.18em] text-teal">
                Our Mission
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-navy">
                Compassion Backed by Clinical Clarity
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {ABOUT_CONTENT.mission}
              </p>
            </div>

            <div className="h-full rounded-2xl border border-border-subtle bg-navy p-8 text-white sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal text-white">
                <Eye className="h-6 w-6" aria-hidden="true" />
              </div>
              <span className="mt-5 block text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                Our Vision
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-white">
                A Trusted Sanctuary for Cancer Care in Pune
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/85">
                {ABOUT_CONTENT.vision}
              </p>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 items-center gap-10 rounded-2xl border border-border-subtle bg-soft-white p-8 lg:grid-cols-12 lg:p-10">
            <div className="lg:col-span-6">
              <ResponsiveImage
                src="/images/hero-consultation.jpg"
                alt="Doctor guiding a patient and family through care options"
                sizes="(min-width: 1024px) 560px, 95vw"
                aspectClassName="aspect-[16/10]"
                className="rounded-xl"
              />
            </div>
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-teal">
                <Sparkles className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Our Approach</span>
              </span>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-navy sm:text-3xl">
                Coordinated Care Around Every Family
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {ABOUT_CONTENT.approach}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/treatments"
                  className="rounded-lg bg-navy px-5 py-2.5 text-xs font-medium text-white transition hover:bg-teal"
                >
                  Explore Treatments
                </Link>
                <Link
                  to="/experts"
                  className="rounded-lg border border-navy/20 bg-white px-5 py-2.5 text-xs font-medium text-navy transition hover:border-teal"
                >
                  View Our Experts
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AppointmentCtaSection />
    </>
  );
}
