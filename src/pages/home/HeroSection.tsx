import { ArrowRight, CalendarCheck, ChevronRight, MapPin, Phone } from 'lucide-react';
import type { FormEvent } from 'react';
import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatedMetric } from '@/components/animations/AnimatedMetric';
import { HeroMotionBackground } from '@/components/animations/HeroMotionBackground';
import { HeroVisualAssembly } from '@/components/animations/HeroVisualAssembly';
import type { LightboxSlide } from '@/components/common/LightboxModal';
import { LightboxModal } from '@/components/common/LightboxModal';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { HERO_CONTENT, HOSPITAL_INFO, PATIENT_JOURNEY_STEPS } from '@/data/hospital';
import { DEPARTMENT_BOOKING_CONFIGS } from '@/data/specialties';
import { TREATMENTS } from '@/data/treatments';
import { useLanguage } from '@/hooks/useLanguage';
import { getMaxBookingIsoDate, getTodayIsoDate } from '@/utils/validators';

const HERO_LIGHTBOX_SLIDES: LightboxSlide[] = [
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

export function HeroSection() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const heroRef = useRef<HTMLElement>(null);
  const [quickDepartment, setQuickDepartment] = useState(
    DEPARTMENT_BOOKING_CONFIGS[0]?.department ?? 'Medical Oncology',
  );
  const [quickDate, setQuickDate] = useState('');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const todayIso = getTodayIsoDate();
  const maxIso = getMaxBookingIsoDate();

  const handleQuickWidgetSubmit = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (quickDepartment) params.set('department', quickDepartment);
    if (quickDate) params.set('date', quickDate);
    navigate(`/book-appointment?${params.toString()}`);
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-[700px] overflow-hidden bg-navy-deep text-white lg:min-h-[820px]"
    >
      <div className="absolute inset-0">
        <ResponsiveImage
          src="/images/hero-consultation.jpg"
          alt="Senior medical oncologist speaking empathetically with a patient and family member in a sunlit consultation room"
          priority
          sizes="100vw"
          className="h-full w-full"
          imgClassName="h-full w-full object-cover object-[62%_25%]"
          disableRevealTransition
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#081829]/95 via-[#0D253E]/86 to-[#102B46]/58"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#081829]/92 via-transparent to-[#081829]/60"
        />
        <HeroMotionBackground containerRef={heroRef} />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[700px] max-w-7xl flex-col justify-between px-4 pb-14 pt-28 sm:px-6 sm:pb-16 sm:pt-34 lg:min-h-[820px] lg:px-8">
        <div className="my-auto grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Narrative Column */}
          <div className="min-w-0 lg:col-span-6 xl:col-span-7">
            <div className="renatus-hero-enter inline-flex items-start gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold sm:text-xs">
              <span className="mt-[0.55em] h-px w-8 shrink-0 bg-gold/80" aria-hidden="true" />
              <span>{t('hero.eyebrow', HERO_CONTENT.eyebrow)}</span>
            </div>

            <h1 className="renatus-hero-enter-delay-1 mt-5 font-serif text-[clamp(2.15rem,4.3vw,3.65rem)] font-semibold leading-[1.09] tracking-[-0.02em] text-white">
              {t('hero.headline', HERO_CONTENT.headline)}
            </h1>

            <p className="renatus-hero-enter-delay-2 mt-5 max-w-xl text-base leading-[1.72] text-white/85 sm:text-[17.5px]">
              {t('hero.description', HERO_CONTENT.description)}
            </p>

            <div className="renatus-hero-enter-delay-3 mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/book-appointment"
                className="btn-press inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-teal px-6 py-3.5 text-sm font-medium text-white shadow-lg hover:-translate-y-0.5 hover:bg-teal-dark"
              >
                <CalendarCheck className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>{t('cta.book', HERO_CONTENT.primaryCta)}</span>
              </Link>
              <Link
                to="/treatments"
                className="btn-press group inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-white/30 bg-white/[0.06] px-6 py-3.5 text-sm font-medium text-white backdrop-blur-xs hover:-translate-y-0.5 hover:border-gold/60 hover:bg-white/14"
              >
                <span>{t('cta.explore', HERO_CONTENT.secondaryCta)}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="renatus-hero-enter-delay-3 mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/85">
              <a
                href={HOSPITAL_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-gold"
              >
                <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>Direct Care Line: {HOSPITAL_INFO.phoneDisplay}</span>
              </a>
              <span className="hidden h-3.5 w-px bg-white/25 sm:inline-block" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 text-white/78">
                <MapPin className="h-3.5 w-3.5 text-gold/85" aria-hidden="true" />
                <span>Parvati Paytha, Pune · Maharashtra 411009</span>
              </span>
            </div>

            {/* Verified Clinical Architecture Metrics */}
            <div className="mt-8 grid max-w-xl grid-cols-3 divide-x divide-white/15 border-t border-white/15 pt-6">
              <div className="pr-3 sm:pr-5">
                <p className="font-serif text-2xl font-semibold tabular-nums text-white sm:text-[30px]">
                  <AnimatedMetric value={TREATMENTS.length} />
                </p>
                <p className="mt-1 text-[11px] leading-snug text-white/78 sm:text-xs">
                  Confirmed Care Pathways
                </p>
              </div>
              <div className="px-3 sm:px-5">
                <p className="font-serif text-2xl font-semibold tabular-nums text-gold sm:text-[30px]">
                  <AnimatedMetric value={PATIENT_JOURNEY_STEPS.length} />
                </p>
                <p className="mt-1 text-[11px] leading-snug text-white/78 sm:text-xs">
                  Guided Journey Stages
                </p>
              </div>
              <div className="pl-3 sm:pl-5">
                <p className="font-serif text-2xl font-semibold tabular-nums text-white sm:text-[30px]">
                  <AnimatedMetric value={3} />
                </p>
                <p className="mt-1 text-[11px] leading-snug text-white/78 sm:text-xs">
                  Holistic Support Pillars
                </p>
              </div>
            </div>
          </div>

          {/* Sanctuary Showcase & Consultation Planner */}
          <div className="min-w-0 space-y-5 lg:col-span-6 xl:col-span-5">
            <HeroVisualAssembly onOpenLightbox={(idx) => setLightboxIndex(idx ?? 0)} />

            <form
              onSubmit={handleQuickWidgetSubmit}
              className="renatus-hero-enter-delay-2 rounded-2xl border border-white/20 bg-white/[0.97] p-5 text-navy shadow-[0_24px_48px_-16px_rgba(7,20,34,0.45)] sm:p-6"
            >
              <div className="flex items-center justify-between border-b border-border-subtle pb-3.5">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-teal-dark">
                    Outpatient Consultation Planner
                  </p>
                  <h2 className="mt-0.5 font-serif text-lg font-semibold text-navy sm:text-xl">
                    Plan Your Visit
                  </h2>
                </div>
                <span className="hidden h-2 w-2 rounded-full bg-gold sm:inline-block" aria-hidden="true" />
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="hero-quick-department"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-muted"
                  >
                    Department / Specialty
                  </label>
                  <select
                    id="hero-quick-department"
                    value={quickDepartment}
                    onChange={(e) => setQuickDepartment(e.target.value)}
                    className="mt-1.5 min-h-[42px] w-full min-w-0 rounded-lg border border-border-subtle bg-soft-white px-3 py-2 text-sm text-navy transition focus:border-teal focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/15"
                  >
                    {DEPARTMENT_BOOKING_CONFIGS.map((cfg) => (
                      <option key={cfg.department} value={cfg.department}>
                        {cfg.department}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="hero-quick-date"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-muted"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="hero-quick-date"
                    type="date"
                    min={todayIso}
                    max={maxIso}
                    value={quickDate}
                    onChange={(e) => setQuickDate(e.target.value)}
                    className="mt-1.5 min-h-[42px] w-full min-w-0 rounded-lg border border-border-subtle bg-soft-white px-3 py-2 text-sm text-navy transition focus:border-teal focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/15"
                  />
                </div>
              </div>

              <p className="mt-3 text-[11px] leading-relaxed text-muted">
                All requested dates are coordinated and confirmed by reception on{' '}
                <strong className="font-semibold text-navy">{HOSPITAL_INFO.phoneDisplay}</strong>.
              </p>

              <button
                type="submit"
                className="btn-press mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-white hover:bg-teal"
              >
                <span>Continue to Appointment Request</span>
                <ChevronRight className="h-4 w-4 text-gold" aria-hidden="true" />
              </button>
            </form>
          </div>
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
