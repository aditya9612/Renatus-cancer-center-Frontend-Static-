import { ArrowRight, CalendarCheck, ChevronDown, Info, MapPin, Phone } from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HERO_CONTENT, HOSPITAL_INFO } from '@/data/hospital';
import { DEPARTMENT_BOOKING_CONFIGS } from '@/data/specialties';
import { useLanguage } from '@/hooks/useLanguage';
import {
  getMaxBookingIsoDate,
  getTodayIsoDate,
  isValidRequestedDate,
} from '@/utils/validators';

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
  const [quickDepartment, setQuickDepartment] = useState(
    DEPARTMENT_BOOKING_CONFIGS[0]?.department ?? 'Medical Oncology',
  );
  const [quickDate, setQuickDate] = useState('');
  const [dateError, setDateError] = useState<string | null>(null);

  const todayIso = getTodayIsoDate();
  const maxIso = getMaxBookingIsoDate();
  const isEnglish = language === 'en';

  const headlineText = t('hero.headline', HERO_CONTENT.headline);
  const headlineClauses = splitHeadlineClauses(headlineText);
  const hasThreeClauses = headlineClauses.length === 3;

  const supportingCopy = isEnglish
    ? 'Medical oncology, dedicated breast care and surgery, and multidisciplinary supportive healing in Pune—guiding patients and families with clarity and dignity.'
    : t('hero.description', HERO_CONTENT.description);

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
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#071524] via-[#0B1F33] to-[#0E2740] text-white"
    >
      {/* Clean light architectural plinth anchored beneath the Warm Ivory consultation dock */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-soft-white sm:h-20 lg:h-[76px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-3.5 pt-[78px] sm:px-6 sm:pb-4 sm:pt-[96px] md:pt-[102px] lg:px-8 lg:pb-5 lg:pt-[108px] xl:pt-[114px]">
        {/* Centered Editorial Hero Content */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="renatus-hero-enter inline-flex items-center justify-center gap-2.5 text-[11px] font-semibold uppercase leading-snug tracking-[0.11em] text-[#E6CA95] sm:text-xs sm:tracking-[0.16em]">
            <span
              className="hidden h-px w-5 shrink-0 bg-[#DFC796]/85 min-[420px]:block sm:w-7 xl:w-8"
              aria-hidden="true"
            />
            <span>{t('hero.eyebrow', HERO_CONTENT.eyebrow)}</span>
            <span
              className="hidden h-px w-5 shrink-0 bg-[#DFC796]/85 min-[420px]:block sm:w-7 xl:w-8"
              aria-hidden="true"
            />
          </div>

          <h1
            id="hero-heading"
            className="renatus-hero-enter-delay-1 text-fluid-hero-home mt-3 font-serif font-semibold leading-[1.11] tracking-[-0.02em] text-white sm:mt-3.5"
          >
            {isEnglish ? (
              <>
                <span className="block">Compassionate Cancer Care,</span>
                <span className="mt-0.5 block sm:mt-1">
                  Personalised{' '}
                  <span className="font-normal italic text-[#E6CA95]">for Every Journey.</span>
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

          <p className="renatus-hero-enter-delay-2 text-fluid-lead mx-auto mt-3 max-w-[60ch] leading-[1.62] text-white/86 sm:mt-3.5">
            {supportingCopy}
          </p>

          {/* Primary & Secondary Actions */}
          <div className="renatus-hero-enter-delay-3 mt-4 flex flex-col gap-2.5 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:items-center min-[480px]:justify-center sm:mt-5 sm:gap-3.5">
            <Link
              to="/book-appointment"
              className="btn-press inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-teal-dark bg-[#137276] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6CA95] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1F33] min-[480px]:w-auto lg:min-h-[46px] lg:gap-2.5 lg:px-6"
            >
              <CalendarCheck className="h-4 w-4 shrink-0 text-[#E6CA95]" aria-hidden="true" />
              <span>{t('cta.book', 'Book Appointment')}</span>
            </Link>

            <Link
              to="/treatments"
              className="btn-press group inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/25 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-white hover:border-[#E6CA95]/70 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6CA95] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1F33] min-[480px]:w-auto lg:min-h-[46px] lg:px-5.5"
            >
              <span>{t('cta.explore', 'Explore Treatments')}</span>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-[#E6CA95] transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Verified Hospital Contact & Location Strip */}
          <div className="renatus-hero-enter-delay-3 mx-auto mt-4 max-w-xl border-t border-white/15 pt-3 sm:mt-5 sm:pt-3.5">
            <ul className="flex flex-col items-center justify-center gap-1.5 text-[12.5px] text-white/85 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2 sm:text-[13px]">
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
              <li className="sm:border-l sm:border-white/20 sm:pl-6">
                <a
                  href={HOSPITAL_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[28px] items-center gap-1.5 text-white/82 transition-colors hover:text-[#E6CA95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6CA95] sm:gap-2"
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

        {/* Integrated Warm Ivory Outpatient Consultation Dock */}
        <form
          onSubmit={handleQuickWidgetSubmit}
          noValidate
          aria-labelledby="hero-planner-heading"
          className="renatus-hero-enter-delay-2 mt-5 rounded-2xl border border-[#DFD7C5] bg-[#FAF7F1] p-4 text-navy shadow-[0_22px_50px_-18px_rgba(8,24,41,0.28)] sm:mt-7 sm:px-6 sm:py-5 lg:mt-8"
        >
          <div className="flex flex-col gap-1.5 border-b border-[#E5DEC9] pb-3 md:flex-row md:items-end md:justify-between md:gap-4">
            <div className="flex flex-col gap-0.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-teal-dark">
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
    </section>
  );
}
