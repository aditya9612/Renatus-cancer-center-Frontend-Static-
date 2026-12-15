import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { LightboxSlide } from '@/components/common/LightboxModal';
import { LightboxModal } from '@/components/common/LightboxModal';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { RENATUS_TOKENS } from '@/config/designTokens';

const MOTION_EASE = [...RENATUS_TOKENS.motion.easingTuple] as const;

const ABOUT_SLIDES: LightboxSlide[] = [
  {
    id: 'about-reception-atrium',
    title: 'Welcome & Patient Concierge Atrium',
    category: 'Architectural Render · Reception & Lounge',
    description:
      'Natural daylight, warm fluted timber, travertine stone, and calm lounge seating designed to offer quiet orientation from arrival.',
    image: '/images/about-consultation-room.jpg',
    imageAlt:
      'Sunlit architectural reception atrium and patient lounge at Renatus Cancer Centre (illustrative architectural render)',
    badgeLabel: 'Illustrative Architectural Render',
  },
  {
    id: 'about-consultation-suite',
    title: 'Private Family Consultation Lounge',
    category: 'Architectural Render · Consultation Environment',
    description:
      'Dedicated private rooms supporting unhurried discussions across medical oncology, breast care, breast surgery, and supportive disciplines.',
    image: '/images/about-renatus-desk.jpg',
    imageAlt:
      'Private family consultation lounge bathed in natural daylight (illustrative architectural render)',
    badgeLabel: 'Illustrative Architectural Render',
  },
];

export function AboutRenatusSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const framerReducedMotion = Boolean(useReducedMotion());
  const [mediaReducedMotion, setMediaReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e: MediaQueryListEvent) => setMediaReducedMotion(e.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  const prefersReducedMotion = framerReducedMotion || mediaReducedMotion;

  return (
    <section
      id="about-renatus"
      aria-labelledby="about-renatus-heading"
      className="relative scroll-mt-20 overflow-x-clip bg-soft-white py-16 text-ink sm:py-24 lg:py-28 xl:py-32"
    >
      {/* Subtle architectural top transition hairline from dark marquee */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-navy/15 to-transparent"
      />

      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Movement 1: Editorial Introduction + Architectural Image Centrepiece (50/50) */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-16">
          {/* Left Column: Editorial Storytelling & Primary Navigation */}
          <div className="lg:col-span-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.62, ease: MOTION_EASE }}
              className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-teal sm:text-xs"
            >
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span>About Renatus Cancer Centre</span>
            </motion.div>

            <motion.h2
              id="about-renatus-heading"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.74, delay: 0.08, ease: MOTION_EASE }}
              className="mt-5 font-serif text-[clamp(2.15rem,3.8vw,3.5rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-navy"
            >
              Care Beyond Treatment.
              <br />
              Designed Around{' '}
              <span className="font-medium italic text-[#9B783D]">People.</span>
            </motion.h2>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.72, delay: 0.16, ease: MOTION_EASE }}
              className="mt-6 max-w-[54ch] text-base leading-[1.78] text-[#3B4A5A] sm:text-[17px] lg:text-[18px]"
            >
              At Renatus Cancer Centre, we bring together medical oncology, dedicated breast cancer
              and breast surgery pathways, preventive screening guidance, and multidisciplinary
              supportive care in a calm, accessible environment.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.68, delay: 0.24, ease: MOTION_EASE }}
              className="mt-8 flex flex-col gap-3.5 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
              <Link
                to="/about"
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg border border-navy bg-navy px-6 py-3.5 text-sm font-medium tracking-wide text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-teal hover:bg-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-soft-white motion-reduce:hover:translate-y-0 sm:w-auto"
              >
                <span>Discover Renatus</span>
                <ArrowRight
                  className="h-4 w-4 text-gold transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
                  aria-hidden="true"
                />
              </Link>

              <Link
                to="/mission-and-vision"
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg border border-navy/25 bg-white/85 px-6 py-3.5 text-sm font-medium tracking-wide text-navy transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-teal hover:bg-white hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-soft-white motion-reduce:hover:translate-y-0 sm:w-auto"
              >
                <span>Explore Our Mission &amp; Vision</span>
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Asymmetric Architectural Two-Image Composition */}
          <div className="lg:col-span-6">
            <div className="relative sm:pb-16 lg:pb-20">
              {/* Main Image: Sunlit Architectural Reception & Lounge (Smooth Clip Reveal) */}
              <div className="w-full sm:mr-auto sm:w-[88%]">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(0)}
                  aria-label="Inspect architectural render of Welcome and Patient Concierge Atrium"
                  className="group relative block w-full cursor-zoom-in overflow-hidden rounded-[14px] text-left ring-1 ring-navy/10 shadow-[0_24px_56px_-18px_rgba(16,43,70,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-4 focus-visible:ring-offset-soft-white"
                >
                  <motion.div
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, y: 18, scale: 1.02 }
                    }
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.85, ease: MOTION_EASE }}
                  >
                    <ResponsiveImage
                      src={ABOUT_SLIDES[0].image}
                      alt={ABOUT_SLIDES[0].imageAlt}
                      aspectClassName="aspect-[16/11]"
                      imgClassName="object-[42%_center] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035] motion-reduce:group-hover:scale-100"
                      disableRevealTransition
                    />
                  </motion.div>
                </button>
              </div>

              {/* Secondary Image: Private Consultation Environment (Subtle Stagger & Controlled Overlap) */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.78, delay: 0.2, ease: MOTION_EASE }}
                className="relative z-10 mt-4 w-full sm:absolute sm:bottom-0 sm:right-0 sm:mt-0 sm:w-[46%]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(1)}
                  aria-label="Inspect architectural render of Private Family Consultation Lounge"
                  className="group relative block w-full cursor-zoom-in overflow-hidden rounded-[12px] border-[6px] border-soft-white bg-soft-white text-left ring-1 ring-navy/10 shadow-[0_24px_48px_-14px_rgba(16,43,70,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-4 focus-visible:ring-offset-soft-white"
                >
                  <ResponsiveImage
                    src={ABOUT_SLIDES[1].image}
                    alt={ABOUT_SLIDES[1].imageAlt}
                    aspectClassName="aspect-[16/10]"
                    imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                    disableRevealTransition
                  />
                </button>
              </motion.div>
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
