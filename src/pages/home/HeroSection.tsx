import { ArrowRight, CalendarCheck, ChevronDown, Expand, Info, MapPin, Phone } from 'lucide-react';
import type { CSSProperties, FormEvent } from 'react';
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HeroMotionBackground } from '@/components/animations/HeroMotionBackground';
import type { LightboxSlide } from '@/components/common/LightboxModal';
import { LightboxModal } from '@/components/common/LightboxModal';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { HERO_CONTENT, HOSPITAL_INFO } from '@/data/hospital';
import { DEPARTMENT_BOOKING_CONFIGS } from '@/data/specialties';
import { useLanguage } from '@/hooks/useLanguage';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import {
  getMaxBookingIsoDate,
  getTodayIsoDate,
  isValidRequestedDate,
} from '@/utils/validators';
import './HeroSection.css';

interface HeroBackgroundSlide {
  id: string;
  src: string;
  alt: string;
  mobilePosition: string;
  desktopPosition: string;
}

const HERO_SLIDE_INTERVAL_MS = 5500;

const HERO_BACKGROUND_SLIDES: HeroBackgroundSlide[] = [
  {
    id: 'renatus-survivors-day',
    src: '/images/events/cancer-survivors-day-2026-community-group.jpg',
    alt: 'Cancer survivors, families, and the Renatus Cancer Centre care team gathered together on Cancer Survivors Day',
    mobilePosition: '56% 36%',
    desktopPosition: '56% 32%',
  },
  {
    id: 'renatus-care-desk',
    src: '/images/about-renatus-desk.jpg',
    alt: 'Renatus Cancer Centre patient care coordinators welcoming and guiding families at the reception desk',
    mobilePosition: '58% 28%',
    desktopPosition: '58% 32%',
  },
  {
    id: 'renatus-blood-camp-unity',
    src: '/images/events/blood-donation-camp-2026-unity.jpg',
    alt: 'Renatus Cancer Centre clinicians, volunteers, and voluntary blood donor gathered in shared gratitude',
    mobilePosition: '54% 34%',
    desktopPosition: '56% 34%',
  },
  {
    id: 'renatus-consultation-room',
    src: '/images/about-consultation-room.jpg',
    alt: 'Private outpatient consultation and examination room at Renatus Cancer Centre in Pune',
    mobilePosition: '54% 46%',
    desktopPosition: '52% 44%',
  },
  {
    id: 'renatus-blood-camp-desk',
    src: '/images/events/blood-donation-camp-2026-screening-desk.jpg',
    alt: 'Renatus Cancer Centre nursing and care team coordinating screening at the Blood Donation Camp desk',
    mobilePosition: '66% 12%',
    desktopPosition: '68% 26%',
  },
  {
    id: 'renatus-gp-session',
    src: '/images/events/gp-early-cancer-recognition-hall.jpg',
    alt: 'Renatus Cancer Centre oncology specialist presenting on early cancer recognition to physicians in Pune',
    mobilePosition: '62% 30%',
    desktopPosition: '70% 34%',
  },
];

const HERO_LIGHTBOX_SLIDES: LightboxSlide[] = [
  {
    id: 'hero-consultation-room',
    title: 'Empathetic Oncology Consultation',
    category: 'Clinical Care',
    description:
      'Unhurried specialist consultations where medical oncologists, patients, and families review findings and plan personalised care with clarity.',
    image: '/images/hero-consultation.jpg',
    imageAlt:
      'Senior medical oncologist speaking empathetically with a patient and family member in a sunlit consultation room',
  },
  {
    id: 'hero-sanctuary',
    title: 'Welcome & Healing Atrium Sanctuary',
    category: 'Hospital Environment',
    description:
      'Calm, natural-toned reception sanctuary designed to replace clinical anxiety with warmth, daylight, and clear wayfinding.',
    image: '/images/hero-sanctuary.jpg',
    imageAlt: 'Calm sunlit atrium at Renatus Cancer Centre',
  },
  {
    id: 'hero-consultation-suite',
    title: 'Private Family Consultation Suites',
    category: 'Consultation Areas',
    description:
      'Quiet, private suites where medical oncologists, breast surgeons, and families discuss diagnostic findings without rushing.',
    image: '/images/facility-consultation-suite.jpg',
    imageAlt: 'Private oncology family consultation suite',
  },
  {
    id: 'hero-empathetic-care',
    title: 'Personalised Oncology & Breast Care',
    category: 'Clinical Care',
    description:
      'Coordinated oncology evaluation, breast care, and supportive therapy under one compassionate Pune roof.',
    image: '/images/treatment-breast-care.jpg',
    imageAlt: 'Compassionate breast care consultation',
  },
];

function splitHeadlineClauses(headline: string): string[] {
  const parts = headline
    .split(/(?<=[.।])\s+/)
    .map((part) => part.trim())
    .filter(Boolean);
  return parts.length >= 2 ? parts : [headline];
}

export function HeroSection() {
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [quickDepartment, setQuickDepartment] = useState(
    DEPARTMENT_BOOKING_CONFIGS[0]?.department ?? 'Medical Oncology',
  );
  const [quickDate, setQuickDate] = useState('');
  const [dateError, setDateError] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [slideState, setSlideState] = useState<{
    active: number;
    previous: number | null;
  }>({ active: 0, previous: null });
  const [isInViewport, setIsInViewport] = useState(true);
  const [isDocumentHidden, setIsDocumentHidden] = useState(
    () => typeof document !== 'undefined' && document.hidden,
  );
  const [shouldPreloadRest, setShouldPreloadRest] = useState(false);

  useEffect(() => {
    const heroNode = heroRef.current;
    if (!heroNode || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInViewport(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );

    observer.observe(heroNode);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const handleVisibilityChange = () => {
      setIsDocumentHidden(document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const frameId = window.requestAnimationFrame(() => {
      setShouldPreloadRest(true);
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [prefersReducedMotion]);

  const shouldAutoSlide =
    HERO_BACKGROUND_SLIDES.length > 1 &&
    !prefersReducedMotion &&
    isInViewport &&
    !isDocumentHidden;

  useEffect(() => {
    if (!shouldAutoSlide) return;
    const intervalId = window.setInterval(() => {
      setSlideState((prev) => ({
        active: (prev.active + 1) % HERO_BACKGROUND_SLIDES.length,
        previous: prev.active,
      }));
    }, HERO_SLIDE_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, [shouldAutoSlide]);

  const activeSlideIndex = prefersReducedMotion ? 0 : slideState.active;
  const previousSlideIndex = prefersReducedMotion ? null : slideState.previous;

  const todayIso = getTodayIsoDate();
  const maxIso = getMaxBookingIsoDate();
  const isEnglish = language === 'en';

  const headlineText = t('hero.headline', HERO_CONTENT.headline);
  const headlineClauses = splitHeadlineClauses(headlineText);
  const hasThreeClauses = headlineClauses.length === 3;

  const supportingCopy = t('hero.description', HERO_CONTENT.description);

  const handleQuickWidgetSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (quickDate && !isValidRequestedDate(quickDate)) {
      setDateError('Please choose a valid date within the next 90 days.');
      return;
    }
    setDateError(null);
    const params = new URLSearchParams();
    if (quickDepartment) params.set('department', quickDepartment);
    if (quickDate) params.set('date', quickDate);
    navigate(`/book-appointment?${params.toString()}`);
  };

  return (
    <section
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#071524] via-[#0B1F33] to-[#0E2740] text-white"
    >
      {/* Full-Width Renatus Photographic Stage with Automatic Background Slider & Brand-Navy Scrims */}
      <div className="renatus-hero-photo-stage">
        {HERO_BACKGROUND_SLIDES.map((slide, idx) => {
          if (idx > 0 && !shouldPreloadRest) return null;

          const isActive = idx === activeSlideIndex;
          const isPrevious = idx === previousSlideIndex && previousSlideIndex !== activeSlideIndex;
          const slideLifecycleState = isActive ? 'active' : isPrevious ? 'previous' : 'idle';

          return (
            <div
              key={slide.id}
              data-hero-slide={slide.id}
              data-slide-state={slideLifecycleState}
              aria-hidden={!isActive}
              style={
                {
                  '--hero-slide-pos-mobile': slide.mobilePosition,
                  '--hero-slide-pos-desktop': slide.desktopPosition,
                } as CSSProperties
              }
              className="renatus-hero-slide"
            >
              <ResponsiveImage
                src={slide.src}
                alt={isActive ? slide.alt : ''}
                priority={idx === 0}
                sizes="(min-width: 1280px) 78vw, 100vw"
                className="h-full w-full bg-[#071524]"
                imgClassName="renatus-hero-photo-img h-full w-full"
                disableRevealTransition
              />
            </div>
          );
        })}
        <div aria-hidden="true" className="renatus-hero-photo-side-scrim" />
        <div aria-hidden="true" className="renatus-hero-photo-top-scrim" />
        <div aria-hidden="true" className="renatus-hero-photo-bottom-scrim" />
      </div>

      {/* Preserved 3D Atmospheric Canvas & Architectural Depth Stage */}
      <HeroMotionBackground containerRef={heroRef} />

      {/* Clean light architectural plinth anchored beneath the Warm Ivory consultation dock */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-24 bg-soft-white sm:h-20 lg:h-[76px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-3.5 pt-[178px] min-[375px]:pt-[194px] min-[430px]:pt-[212px] min-[600px]:pt-[262px] sm:px-6 sm:pb-4 md:pt-[310px] lg:px-8 lg:pb-5 lg:pt-[104px] xl:pt-[112px] 2xl:pt-[122px]">
        {/* Asymmetric Ruby Hall-Inspired Editorial Hero Row */}
        <div className="relative lg:flex lg:items-end lg:justify-between lg:gap-8">
          <div className="max-w-2xl text-left lg:max-w-[560px] xl:max-w-[660px]">
            <div className="renatus-hero-enter inline-flex items-center gap-2 text-[10.5px] font-semibold uppercase leading-snug tracking-[0.06em] text-[#E6CA95] min-[390px]:text-[11px] min-[390px]:tracking-[0.075em] sm:gap-2.5 sm:text-xs sm:tracking-[0.16em]">
              <span
                className="hidden h-px w-5 shrink-0 bg-[#DFC796]/85 min-[420px]:block sm:w-7 xl:w-8"
                aria-hidden="true"
              />
              <span>{t('hero.eyebrow', HERO_CONTENT.eyebrow)}</span>
            </div>

            <h1
              id="hero-heading"
              className="renatus-hero-enter-delay-1 text-fluid-hero-home mt-3 font-serif font-semibold leading-[1.11] tracking-[-0.02em] text-white drop-shadow-[0_2px_16px_rgba(7,21,36,0.45)] sm:mt-3.5"
            >
              {isEnglish ? (
                <>
                  <span className="block">Comprehensive Cancer</span>{' '}
                  <span className="mt-0.5 block sm:mt-1">
                    Treatment &amp;{' '}
                    <span className="font-normal italic text-[#E6CA95]">Care in Pune</span>
                  </span>
                </>
              ) : hasThreeClauses ? (
                <>
                  <span className="sm:block">{headlineClauses[0]}</span>{' '}
                  <span className="sm:block">{headlineClauses[1]}</span>{' '}
                  <span className="text-[#E6CA95] sm:block">{headlineClauses[2]}</span>
                </>
              ) : (
                headlineText
              )}
            </h1>

            <p className="renatus-hero-enter-delay-2 text-fluid-lead mt-3 max-w-[49ch] leading-[1.62] text-white/90 sm:mt-3.5">
              {supportingCopy}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="renatus-hero-enter-delay-3 mt-4.5 flex flex-col gap-2.5 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:items-center sm:mt-5 sm:gap-3.5">
              <Link
                to="/book-appointment"
                className="btn-press inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-teal-dark bg-[#137276] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(7,21,36,0.65)] hover:bg-teal-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6CA95] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1F33] min-[480px]:w-auto lg:min-h-[46px] lg:gap-2.5 lg:px-6"
              >
                <CalendarCheck className="h-4 w-4 shrink-0 text-[#E6CA95]" aria-hidden="true" />
                <span>{t('cta.book', 'Book Appointment')}</span>
              </Link>

              <Link
                to="/treatments"
                className="btn-press group inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/30 bg-[#08192B]/65 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm hover:border-[#E6CA95]/75 hover:bg-[#0D253E]/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6CA95] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1F33] min-[480px]:w-auto lg:min-h-[46px] lg:px-5.5"
              >
                <span>{t('cta.explore', 'Explore Treatments')}</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[#E6CA95] transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Verified Hospital Contact & Location Strip */}
            <div className="renatus-hero-enter-delay-3 mt-4.5 border-t border-white/15 pt-3 sm:mt-5 sm:pt-3.5">
              <ul className="flex flex-col items-start gap-1.5 text-[12.5px] text-white/88 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-2 sm:text-[13px]">
                <li>
                  <a
                    href={HOSPITAL_INFO.phoneHref}
                    className="inline-flex min-h-[28px] items-center gap-1.5 font-medium text-white transition-colors hover:text-[#E6CA95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6CA95] sm:gap-2"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#E6CA95] lg:h-4 lg:w-4" aria-hidden="true" />
                    <span>
                      Reception Desk:{' '}
                      <strong className="font-semibold text-white">{HOSPITAL_INFO.phoneDisplay}</strong>
                    </span>
                  </a>
                </li>
                <li className="sm:border-l sm:border-white/20 sm:pl-5">
                  <a
                    href={HOSPITAL_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[28px] items-center gap-1.5 text-white/86 transition-colors hover:text-[#E6CA95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6CA95] sm:gap-2"
                  >
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0 text-[#E6CA95] lg:h-4 lg:w-4"
                      aria-hidden="true"
                    />
                    <span>Parvati Paytha, Pune · 411009</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Discreet Clinic Gallery Lightbox Trigger (Anchored cleanly over photography) */}
          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            aria-label="Inspect Renatus Cancer Centre care environments in fullscreen lightbox"
            className="btn-press group renatus-hero-enter-delay-3 absolute -top-[40px] right-0 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#DFC796]/40 bg-[#071524]/82 px-2.5 py-1 text-[10.5px] font-medium text-white shadow-[0_10px_28px_-8px_rgba(3,10,20,0.75)] backdrop-blur-md hover:border-[#E6CA95]/80 hover:bg-[#0D253E]/95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6CA95] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1F33] min-[600px]:-top-[52px] sm:px-3.5 sm:py-1.5 sm:text-xs lg:static lg:mb-1 lg:shrink-0"
          >
            <Expand
              className="h-3.5 w-3.5 shrink-0 text-[#E6CA95] transition-transform duration-200 group-hover:scale-110"
              aria-hidden="true"
            />
            <span>Clinic Gallery</span>
          </button>
        </div>

        {/* Integrated Warm Ivory Outpatient Consultation Dock */}
        <form
          onSubmit={handleQuickWidgetSubmit}
          noValidate
          aria-labelledby="hero-planner-heading"
          className="renatus-hero-enter-delay-2 mt-5 rounded-2xl border border-[#DFD7C5] bg-[#FAF7F1] p-4 text-navy shadow-[0_22px_50px_-18px_rgba(8,24,41,0.34)] sm:mt-6 sm:px-6 sm:py-5 lg:mt-8"
        >
          <div className="flex flex-col gap-1.5 border-b border-[#E5DEC9] pb-3 md:flex-row md:items-end md:justify-between md:gap-4">
            <div className="flex flex-col gap-0.5 shrink-0">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-dark sm:whitespace-nowrap sm:tracking-[0.15em]">
                Outpatient Consultation Planner
              </span>
              <h2
                id="hero-planner-heading"
                className="font-serif text-[clamp(1.125rem,1.02rem+0.4vw,1.3rem)] font-semibold leading-tight text-navy"
              >
                Plan Your Visit
              </h2>
            </div>

            <p
              id="hero-quick-note"
              className="flex items-start gap-1.5 text-xs leading-snug text-muted md:items-center"
            >
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-dark sm:mt-0" aria-hidden="true" />
              <span>
                Request only — OPD timings confirmed by reception on{' '}
                <a
                  href={HOSPITAL_INFO.phoneHref}
                  className="font-semibold text-navy underline decoration-teal/45 underline-offset-2 hover:text-teal-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                >
                  {HOSPITAL_INFO.phoneDisplay}
                </a>
                .
              </span>
            </p>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:items-end lg:gap-4">
            <div className="min-w-0 lg:col-span-4">
              <label htmlFor="hero-quick-department" className="block text-[12.5px] font-semibold text-navy">
                Department / Specialty
              </label>
              <div className="relative mt-1">
                <select
                  id="hero-quick-department"
                  value={quickDepartment}
                  onChange={(e) => setQuickDepartment(e.target.value)}
                  className="h-11 w-full min-w-0 appearance-none rounded-lg border border-[#C9C0AA] bg-white pl-3.5 pr-10 text-sm font-medium text-navy transition-colors focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
                >
                  {DEPARTMENT_BOOKING_CONFIGS.map((cfg) => (
                    <option key={cfg.department} value={cfg.department}>
                      {cfg.department}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="min-w-0 lg:col-span-4">
              <label htmlFor="hero-quick-date" className="block text-[12.5px] font-semibold text-navy">
                Preferred Date <span className="font-normal text-muted">(Optional)</span>
              </label>
              <input
                id="hero-quick-date"
                type="date"
                min={todayIso}
                max={maxIso}
                value={quickDate}
                onChange={(e) => {
                  setQuickDate(e.target.value);
                  if (dateError) setDateError(null);
                }}
                aria-invalid={Boolean(dateError)}
                aria-describedby={dateError ? 'hero-quick-date-error' : 'hero-quick-note'}
                className="mt-1 box-border h-11 w-full min-w-0 max-w-full rounded-lg border border-[#C9C0AA] bg-white px-3.5 text-sm font-medium text-navy transition-colors focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
              />
            </div>

            <div className="min-w-0 sm:col-span-2 lg:col-span-4">
              <button
                type="submit"
                className="btn-press group inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-navy px-4 text-[13.5px] font-semibold text-white shadow-sm hover:bg-teal-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F1] xl:px-5 xl:text-sm"
              >
                <span>Continue to Appointment Request</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[#E6CA95] transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          {dateError && (
            <p
              id="hero-quick-date-error"
              role="alert"
              className="mt-2.5 text-xs font-medium text-red-700"
            >
              {dateError}
            </p>
          )}
        </form>
      </div>

      <LightboxModal
        slides={HERO_LIGHTBOX_SLIDES}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
        showThumbnails
      />
    </section>
  );
}
