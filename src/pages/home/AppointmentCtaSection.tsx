import { CalendarCheck, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HOSPITAL_INFO } from '@/data/hospital';
import { useLanguage } from '@/hooks/useLanguage';

export function AppointmentCtaSection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-navy py-16 text-white lg:py-20">
      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          <span className="h-px w-6 bg-gold/70" aria-hidden="true" />
          <span>Renatus Cancer Centre · Pune</span>
          <span className="h-px w-6 bg-gold/70" aria-hidden="true" />
        </span>

        <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
          {t('finalCta.headline', 'Your Journey to Better Care Starts Here.')}
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
          Whether seeking an initial evaluation, a thoughtful second opinion, or coordinated
          supportive care, our Pune team welcomes your call.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/book-appointment"
            className="inline-flex items-center gap-2 rounded-lg bg-teal px-7 py-4 text-sm font-medium text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-teal-dark"
          >
            <CalendarCheck className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>{t('cta.book', 'Book an Appointment')}</span>
          </Link>
          <a
            href={HOSPITAL_INFO.phoneHref}
            className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-4 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-white/20"
          >
            <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>Call {HOSPITAL_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
