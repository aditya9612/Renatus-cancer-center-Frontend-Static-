import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { LightboxSlide } from '@/components/common/LightboxModal';
import { LightboxModal } from '@/components/common/LightboxModal';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { WHY_CHOOSE_FEATURES } from '@/data/hospital';

const ABOUT_SLIDES: LightboxSlide[] = [
  {
    id: 'about-reception-atrium',
    title: 'Welcome & Patient Concierge Atrium',
    category: 'Care Environment · Reception & Lounge',
    description:
      'Natural daylight, warm fluted timber, travertine stone, and calm lounge seating designed to offer quiet orientation from arrival.',
    image: '/images/about-consultation-room.jpg',
    imageAlt:
      'Sunlit reception atrium and patient lounge at Renatus Cancer Centre',
  },
  {
    id: 'about-consultation-suite',
    title: 'Private Family Consultation Lounge',
    category: 'Care Environment · Consultation Environment',
    description:
      'Dedicated private rooms supporting unhurried discussions across medical oncology, breast care, breast surgery, and supportive disciplines.',
    image: '/images/about-renatus-desk.jpg',
    imageAlt: 'Private family consultation lounge bathed in natural daylight',
  },
];

export function AboutRenatusSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section
      id="about-renatus"
      aria-labelledby="about-renatus-heading"
      className="relative scroll-mt-20 overflow-x-clip bg-soft-white py-16 text-ink sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-16">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-teal sm:text-xs">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span>About Renatus Cancer Centre</span>
            </div>

            <h2
              id="about-renatus-heading"
              className="mt-5 font-serif text-[clamp(2.15rem,3.6vw,3.3rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-navy"
            >
              Care Beyond Treatment.
              <br />
              Designed Around{' '}
              <span className="font-medium italic text-[#8A6A32]">People.</span>
            </h2>

            <p className="mt-6 max-w-[54ch] text-base leading-[1.78] text-[#3B4A5A] sm:text-[17px]">
              At Renatus Cancer Centre in Pune, we bring together medical oncology, dedicated breast
              cancer and breast surgery pathways, preventive screening guidance, and
              multidisciplinary supportive care in a calm, accessible environment.
            </p>

            {/* Concise Care Commitments integrated from Why Choose */}
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {WHY_CHOOSE_FEATURES.slice(0, 4).map((pillar) => (
                <li
                  key={pillar.id}
                  className="flex items-start gap-2.5 rounded-xl border border-border-subtle bg-white p-3.5 text-xs leading-relaxed text-ink"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-navy">{pillar.title}</p>
                    <p className="mt-0.5 text-muted">{pillar.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                to="/about"
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg border border-navy bg-navy px-6 py-3.5 text-sm font-medium tracking-wide text-white transition hover:border-teal hover:bg-teal sm:w-auto"
              >
                <span>Discover Renatus</span>
                <ArrowRight
                  className="h-4 w-4 text-gold transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <Link
                to="/mission-and-vision"
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg border border-navy/25 bg-white px-6 py-3.5 text-sm font-medium tracking-wide text-navy transition hover:border-teal hover:text-teal sm:w-auto"
              >
                <span>Explore Our Mission &amp; Vision</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative sm:pb-16 lg:pb-20">
              <div className="w-full sm:mr-auto sm:w-[88%]">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(0)}
                  aria-label="Inspect Welcome and Patient Concierge Atrium environment"
                  className="group relative block w-full cursor-zoom-in overflow-hidden rounded-[14px] text-left ring-1 ring-navy/10 shadow-[0_24px_56px_-18px_rgba(16,43,70,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-4"
                >
                  <ResponsiveImage
                    src={ABOUT_SLIDES[0].image}
                    alt={ABOUT_SLIDES[0].imageAlt}
                    sizes="(min-width: 1024px) 580px, 95vw"
                    aspectClassName="aspect-[16/11]"
                    imgClassName="object-[42%_center]"
                  />
                </button>
              </div>

              <div className="relative z-10 mt-4 w-full sm:absolute sm:bottom-0 sm:right-0 sm:mt-0 sm:w-[46%]">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(1)}
                  aria-label="Inspect Private Family Consultation Lounge environment"
                  className="group relative block w-full cursor-zoom-in overflow-hidden rounded-[12px] border-[6px] border-soft-white bg-soft-white text-left ring-1 ring-navy/10 shadow-[0_24px_48px_-14px_rgba(16,43,70,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-4"
                >
                  <ResponsiveImage
                    src={ABOUT_SLIDES[1].image}
                    alt={ABOUT_SLIDES[1].imageAlt}
                    sizes="(min-width: 1024px) 300px, 90vw"
                    aspectClassName="aspect-[16/10]"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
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
