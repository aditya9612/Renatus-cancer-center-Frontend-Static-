import { CalendarCheck, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { HOSPITAL_INFO } from '@/data/hospital';
import { useLanguage } from '@/hooks/useLanguage';

export function AppointmentCtaSection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-navy to-navy-deep py-12 text-white lg:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 75% at 50% 50%, rgba(22, 124, 128, 0.14) 0%, rgba(198, 165, 107, 0.06) 42%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
      />
      <Reveal direction="up" className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold sm:text-xs">
          <span className="h-px w-7 bg-gold/75" aria-hidden="true" />
          <span>Renatus Cancer Centre · Pune</span>
          <span className="h-px w-7 bg-gold/75" aria-hidden="true" />
        </span>

        <h2 className="mt-3.5 font-serif text-[clamp(1.7rem,3.2vw,2.65rem)] font-semibold leading-[1.14] text-white">
          {t('finalCta.headline', 'Your Journey to Better Care Starts Here.')}
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/82 sm:text-base">
          Whether seeking an initial evaluation, a thoughtful second opinion, or coordinated
          supportive care, our Pune team welcomes your call.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            to="/book-appointment"
            className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-teal px-6 py-3 text-sm font-medium text-white shadow-lg hover:-translate-y-0.5 hover:bg-teal-dark"
          >
            <CalendarCheck className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>{t('cta.book', 'Book an Appointment')}</span>
          </Link>
          <a
            href={HOSPITAL_INFO.phoneHref}
            className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/25 bg-white/[0.08] px-5 py-3 text-sm font-medium text-white hover:-translate-y-0.5 hover:border-gold/55 hover:bg-white/15"
          >
            <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>Call {HOSPITAL_INFO.phoneDisplay}</span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
