import {
  ArrowRight,
  CalendarCheck,
  ChevronRight,
  Phone,
} from 'lucide-react';
import type { FormEvent } from 'react';
import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import { CountUp } from '@/components/animations/CountUp';
import { HeroMotionBackground } from '@/components/animations/HeroMotionBackground';
import { HeroVisualAssembly } from '@/components/animations/HeroVisualAssembly';
import { PulseDot } from '@/components/animations/PulseDot';
import { Reveal } from '@/components/animations/Reveal';
import { TiltFrame } from '@/components/animations/TiltFrame';
import type { LightboxSlide } from '@/components/common/LightboxModal';
import { LightboxModal } from '@/components/common/LightboxModal';
import { HERO_CONTENT, HOSPITAL_INFO, PATIENT_JOURNEY_STEPS } from '@/data/hospital';
import { TREATMENTS } from '@/data/treatments';
import { useLanguage } from '@/hooks/useLanguage';
import { getTodayIsoDate } from '@/utils/validators';

const HERO_SLIDES = [
  {
    image: '/images/hero-consultation.jpg',
    alt: 'Senior medical oncologist speaking empathetically with a patient and family member in a sunlit consultation room (illustrative visual)',
  },
  {
    image: '/images/hero-sanctuary.jpg',
    alt: 'Calm, sunlit atrium and waiting sanctuary at an international-standard oncology centre (illustrative visual)',
  },
];

const HERO_LIGHTBOX_SLIDES: LightboxSlide[] = [
  {
    id: 'hero-sanctuary',
    title: 'Welcome & Healing Atrium Sanctuary',
    category: 'Hospital Environment',
    description:
      'Calm, natural-toned reception sanctuary designed to replace clinical anxiety with warmth, daylight, and clear wayfinding.',
    image: '/images/hero-sanctuary.jpg',
    imageAlt: 'Calm sunlit atrium at Renatus Cancer Centre (illustrative visual)',
  },
  {
    id: 'hero-consultation-suite',
    title: 'Private Family Consultation Suites',
    category: 'Consultation Areas',
    description:
      'Quiet, private suites where medical oncologists, breast surgeons, and families discuss diagnostic findings without rushing.',
    image: '/images/facility-consultation-suite.jpg',
    imageAlt: 'Private oncology family consultation suite (illustrative visual)',
  },
  {
    id: 'hero-empathetic-care',
    title: 'Personalised Oncology & Breast Care',
    category: 'Clinical Care',
    description:
      'Coordinated oncology evaluation, breast care, and supportive therapy under one compassionate Pune roof.',
    image: '/images/treatment-breast-care.jpg',
    imageAlt: 'Compassionate breast care consultation (illustrative visual)',
  },
];

export function HeroSection() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const heroSectionRef = useRef<HTMLElement>(null);
  const [quickDepartment, setQuickDepartment] = useState('Medical Oncology');
  const [quickDate, setQuickDate] = useState('');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleQuickWidgetSubmit = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (quickDepartment) params.set('department', quickDepartment);
    if (quickDate) params.set('date', quickDate);
    navigate(`/book-appointment?${params.toString()}`);
  };

  return (
    <section
      ref={heroSectionRef}
      className="relative min-h-[700px] overflow-hidden bg-navy text-white lg:min-h-[820px]"
    >
      {/* Background Photo Transitions */}
      <div className="absolute inset-0">
        <Swiper
          modules={[Autoplay, EffectFade, Pagination]}
          effect="fade"
          autoplay={{ delay: 6200, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          className="hero-swiper h-full w-full"
        >
          {HERO_SLIDES.map((slide, idx) => (
            <SwiperSlide key={slide.image} className="h-full">
              <div className="relative h-full w-full">
                <img
                  src={slide.image}
                  alt={slide.alt}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-navy/92 via-navy/78 to-navy/45"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy/90 via-transparent to-navy/50"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Interactive 3D Perspective Grid, Polyhedra, Particles & Cursor Spotlight */}
      <HeroMotionBackground containerRef={heroSectionRef} />

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto flex min-h-[700px] max-w-7xl flex-col justify-between px-4 pb-14 pt-28 sm:px-6 sm:pb-16 sm:pt-32 lg:min-h-[820px] lg:px-8">
        <div className="my-auto grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Narrative, Shimmer CTAs & Factual Structural Highlights */}
          <Reveal direction="left" className="lg:col-span-6 xl:col-span-7">
            <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-gold shadow-lg backdrop-blur-md">
              <PulseDot sizeClassName="h-2 w-2" colorClassName="bg-gold text-gold" />
              <span className="truncate">{t('hero.eyebrow', HERO_CONTENT.eyebrow)}</span>
            </div>

            <h1 className="mt-5 font-serif text-[clamp(2rem,4.3vw,3.35rem)] font-semibold leading-[1.12] text-white drop-shadow-sm">
              {t('hero.headline', HERO_CONTENT.headline)}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              {t('hero.description', HERO_CONTENT.description)}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to="/book-appointment"
                className="btn-shimmer inline-flex items-center gap-2 rounded-lg bg-teal px-6 py-3.5 text-sm font-medium text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-teal-dark"
              >
                <CalendarCheck className="h-4 w-4 text-gold" />
                <span>{t('cta.book', HERO_CONTENT.primaryCta)}</span>
              </Link>
              <Link
                to="/treatments"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white/20"
              >
                <span>{t('cta.explore', HERO_CONTENT.secondaryCta)}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/80">
              <a
                href={HOSPITAL_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 transition hover:text-gold"
              >
                <Phone className="h-3.5 w-3.5 text-gold" />
                <span>Direct Care Line: {HOSPITAL_INFO.phoneDisplay}</span>
              </a>
              <span className="hidden h-3 w-px bg-white/25 sm:inline-block" aria-hidden="true" />
              <span>Parvati Paytha, Pune · Maharashtra 411009</span>
            </div>

            {/* Factual Care Structure Counts (Strictly verified service & pathway counts) */}
            <div className="mt-7 grid max-w-xl grid-cols-3 gap-2.5 border-t border-white/15 pt-5 sm:gap-4">
              <div>
                <p className="font-serif text-2xl font-semibold text-white sm:text-[26px]">
                  <CountUp end={TREATMENTS.length} />
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-white/75 sm:text-xs">
                  Confirmed Care Pathways
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-gold sm:text-[26px]">
                  <CountUp end={PATIENT_JOURNEY_STEPS.length} />
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-white/75 sm:text-xs">
                  Guided Journey Stages
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-white sm:text-[26px]">
                  <CountUp end={3} />
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-white/75 sm:text-xs">
                  Holistic Support Pillars
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Staggered 3D Sanctuary Assembly + Quick Consultation Request */}
          <Reveal direction="right" delay={0.12} className="space-y-5 lg:col-span-6 xl:col-span-5">
            <TiltFrame maxTilt={3.5}>
              <HeroVisualAssembly onOpenLightbox={(idx) => setLightboxIndex(idx ?? 0)} />
            </TiltFrame>

            <TiltFrame maxTilt={2.2} scaleOnHover={1.005}>
              <form
                onSubmit={handleQuickWidgetSubmit}
                className="rounded-2xl border border-white/25 bg-white/95 p-5 text-navy shadow-2xl backdrop-blur-md"
              >
                <div className="flex items-center justify-between border-b border-border-subtle pb-3">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-teal">
                      Quick Consultation Request
                    </p>
                    <h2 className="mt-0.5 font-serif text-lg font-semibold text-navy">
                      Plan Your Visit
                    </h2>
                  </div>
                  <span className="rounded-full bg-gold/15 px-2.5 py-1 text-[10px] font-semibold text-navy">
                    Demo Widget
                  </span>
                </div>

                <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="hero-quick-department"
                      className="block text-[11px] font-medium uppercase tracking-wider text-muted"
                    >
                      Department / Pathway
                    </label>
                    <select
                      id="hero-quick-department"
                      value={quickDepartment}
                      onChange={(e) => setQuickDepartment(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-border-subtle bg-soft-white px-3 py-2 text-sm text-navy focus:border-teal focus:bg-white focus:outline-none"
                    >
                      {TREATMENTS.map((tr) => (
                        <option key={tr.id} value={tr.title}>
                          {tr.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="hero-quick-date"
                      className="block text-[11px] font-medium uppercase tracking-wider text-muted"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="hero-quick-date"
                      type="date"
                      min={getTodayIsoDate()}
                      value={quickDate}
                      onChange={(e) => setQuickDate(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-border-subtle bg-soft-white px-3 py-2 text-sm text-navy focus:border-teal focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-shimmer mt-3.5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-white transition hover:bg-teal"
                >
                  <span>Continue to Booking Form</span>
                  <ChevronRight className="h-4 w-4 text-gold" />
                </button>
              </form>
            </TiltFrame>
          </Reveal>
        </div>
      </div>

      <LightboxModal
        slides={HERO_LIGHTBOX_SLIDES}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </section>
  );
}
