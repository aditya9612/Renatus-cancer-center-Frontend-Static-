import { ArrowRight, Check, Eye } from 'lucide-react';
import type { CSSProperties } from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import type { LightboxSlide } from '@/components/common/LightboxModal';
import { LightboxModal } from '@/components/common/LightboxModal';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { ABOUT_CONTENT, WHY_CHOOSE_FEATURES } from '@/data/hospital';

const ABOUT_SLIDES: LightboxSlide[] = [
  {
    id: 'about-consultation-room',
    title: 'Private Outpatient Consultation Room',
    category: 'Care Environment · Consultation & Examination',
    description:
      'Dedicated clinical consultation and examination room where specialists, patients, and families review findings and plan treatment calmly.',
    image: '/images/about-consultation-room.jpg',
    imageAlt:
      'Private outpatient consultation and examination room at Renatus Cancer Centre',
  },
  {
    id: 'about-renatus-desk',
    title: 'Patient Care & Reception Desk',
    category: 'Care Environment · Reception & Care Desk',
    description:
      'Dedicated reception and patient coordination desk guiding families through consultations, diagnostic schedules, and follow-ups.',
    image: '/images/about-renatus-desk.jpg',
    imageAlt:
      'Renatus Cancer Centre reception and patient care coordination staff at the outpatient desk',
  },
];

export function AboutRenatusSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section
      id="about-renatus"
      aria-labelledby="about-renatus-heading"
      className="section-padding relative scroll-mt-24 overflow-x-clip bg-soft-white text-ink"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-14">
          <Reveal direction="up" className="renatus-stagger-parent lg:col-span-6">
            <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-dark sm:text-xs">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span>About Renatus Cancer Centre</span>
            </div>

            <h2
              id="about-renatus-heading"
              className="text-fluid-section-h2 mt-3.5 font-serif font-semibold leading-[1.14] tracking-[-0.018em] text-navy"
            >
              Care Beyond Treatment.
              <br />
              Designed Around{' '}
              <span className="font-medium italic text-gold-deep">People.</span>
            </h2>

            {/* Editorial Hairline Commitments */}
            <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-3.5 sm:mt-7 sm:grid-cols-2 sm:gap-y-4">
              {WHY_CHOOSE_FEATURES.slice(0, 4).map((pillar, idx) => (
                <li
                  key={pillar.id}
                  style={{ '--stagger-idx': idx } as CSSProperties}
                  className="renatus-stagger-item border-t border-border-subtle pt-3.5"
                >
                  <div className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-teal-dark" aria-hidden="true" />
                    <p className="font-serif text-[15px] font-semibold text-navy sm:text-base">
                      {pillar.title}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <Link
                to="/about"
                className="btn-press group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-medium tracking-wide text-white hover:bg-teal sm:w-auto"
              >
                <span>Discover Renatus</span>
                <ArrowRight
                  className="h-4 w-4 text-gold transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <Link
                to="/mission-and-vision"
                className="btn-press inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-border-subtle bg-white px-5 py-3 text-sm font-medium tracking-wide text-navy hover:border-teal/50 hover:text-teal-dark sm:w-auto"
              >
                <span>Explore Our Mission &amp; Vision</span>
              </Link>
            </div>
          </Reveal>

          <Reveal direction="curtain" delay={120} className="renatus-stagger-parent lg:col-span-6">
            <div className="relative sm:pb-14 lg:pb-16">
              <div className="w-full sm:mr-auto sm:w-[88%]">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(0)}
                  aria-label="Inspect Private Outpatient Consultation Room environment"
                  className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl text-left ring-1 ring-navy/10 shadow-[0_24px_56px_-18px_rgba(16,43,70,0.16)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[0_28px_62px_-16px_rgba(16,43,70,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-4"
                >
                  <ResponsiveImage
                    src={ABOUT_SLIDES[0].image}
                    alt={ABOUT_SLIDES[0].imageAlt}
                    sizes="(min-width: 1024px) 580px, 95vw"
                    aspectClassName="aspect-[16/11]"
                    imgClassName="object-[42%_center]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-deep/75 to-transparent"
                  />
                  <span className="pointer-events-none absolute bottom-4 left-4 max-w-[calc(100%-2rem)] text-[11px] font-medium uppercase tracking-[0.16em] text-white/90 sm:max-w-[46%]">
                    Private Consultation Room
                  </span>
                </button>
              </div>

              <div
                style={{ '--stagger-idx': 2 } as CSSProperties}
                className="renatus-stagger-item relative z-10 mt-4 w-full sm:absolute sm:bottom-0 sm:right-0 sm:mt-0 sm:w-[46%]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(1)}
                  aria-label="Inspect Patient Care and Reception Desk environment"
                  className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border-[5px] border-soft-white bg-soft-white text-left ring-1 ring-navy/10 shadow-[0_24px_48px_-14px_rgba(16,43,70,0.22)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:ring-gold/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-4"
                >
                  <ResponsiveImage
                    src={ABOUT_SLIDES[1].image}
                    alt={ABOUT_SLIDES[1].imageAlt}
                    sizes="(min-width: 1024px) 300px, 90vw"
                    aspectClassName="aspect-[16/10]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-navy-deep/75 to-transparent"
                  />
                  <span className="pointer-events-none absolute bottom-2.5 left-3 right-3 text-[10px] font-medium uppercase tracking-[0.14em] text-white/95">
                    Reception &amp; Care Desk
                  </span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Our Vision subsection */}
        <Reveal direction="up" delay={80}>
          <div className="mt-10 flex flex-col items-start gap-5 rounded-2xl border border-navy/12 bg-navy px-5 py-6 sm:mt-12 sm:flex-row sm:items-center sm:gap-8 sm:px-8 sm:py-8">
            <div
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal text-white"
            >
              <Eye className="h-5 w-5" />
            </div>

            <div className="flex-1">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                Our Vision
              </span>
              <p className="text-fluid-lead mt-2 max-w-[66ch] font-serif font-medium leading-[1.65] text-white">
                {ABOUT_CONTENT.vision}
              </p>
            </div>

            <Link
              to="/mission-and-vision"
              aria-label="Read our full mission and vision"
              className="btn-press group inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold hover:text-white"
            >
              <span>Full Vision</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </div>

      <LightboxModal
        slides={ABOUT_SLIDES}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </section>
  );
}
