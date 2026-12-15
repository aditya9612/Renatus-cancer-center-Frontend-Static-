import { CalendarCheck, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PulseDot } from '@/components/animations/PulseDot';
import { Reveal } from '@/components/animations/Reveal';
import { HOSPITAL_INFO } from '@/data/hospital';
import { useLanguage } from '@/hooks/useLanguage';

export function AppointmentCtaSection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white lg:py-24">
      <div
        aria-hidden="true"
        className="renatus-hero-orb pointer-events-none absolute -left-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-teal/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="renatus-hero-orb pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-gold/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal direction="scale">
          <span className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            <PulseDot sizeClassName="h-2 w-2" colorClassName="bg-gold text-gold" />
            <span>Renatus Cancer Centre · Pune</span>
            <span className="h-px w-6 bg-gold/70" aria-hidden="true" />
          </span>

          <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-white sm:text-5xl">
            {t('finalCta.headline', 'Your Journey to Better Care Starts Here.')}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Whether seeking an initial evaluation, a thoughtful second opinion, or coordinated
            supportive care, our Pune team welcomes your call.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/book-appointment"
              className="btn-shimmer inline-flex items-center gap-2 rounded-lg bg-teal px-7 py-4 text-sm font-medium text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-teal-dark"
            >
              <CalendarCheck className="h-4 w-4 text-gold" />
              <span>{t('cta.book', 'Book an Appointment')}</span>
            </Link>
            <a
              href={HOSPITAL_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-4 text-sm font-medium text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white/20"
            >
              <Phone className="h-4 w-4 text-gold" />
              <span>Call {HOSPITAL_INFO.phoneDisplay}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
