import {
  AlertTriangle,
  ArrowRight,
  CalendarCheck,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { RenatusLogo } from '@/components/common/RenatusLogo';
import { HOSPITAL_INFO } from '@/data/hospital';
import { FOOTER_LINKS } from '@/data/navigation';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative bg-navy-deep text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 pb-26 pt-9 sm:px-6 sm:pb-22 sm:pt-12 lg:px-8 lg:pb-10 lg:pt-14">
        {/* Institutional Appointment & Direct Care Invitation Strip */}
        <Reveal direction="up" className="mb-9 sm:mb-10">
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-white/12 bg-navy/80 p-5 sm:p-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold sm:text-xs">
                <span className="h-px w-6 bg-gold/75" aria-hidden="true" />
                <span>Renatus Cancer Centre · Pune</span>
              </span>
              <h2 className="text-fluid-panel-h2 mt-1.5 font-serif font-semibold leading-snug text-white">
                Guidance for New Consultations &amp; Second Opinions
              </h2>
              <p className="mt-1.5 text-fluid-body leading-relaxed text-white/78">
                Speak directly with our reception desk or submit an outpatient consultation request online.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/book-appointment"
                className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-teal px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-white shadow-sm hover:bg-teal-dark"
              >
                <CalendarCheck className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Book Appointment</span>
              </Link>
              <a
                href={HOSPITAL_INFO.phoneHref}
                className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/20 bg-white/[0.06] px-5 py-2.5 text-xs font-medium text-white hover:border-gold/55 hover:bg-white/12"
              >
                <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>{HOSPITAL_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-10 min-[600px]:grid-cols-2 lg:grid-cols-12 lg:gap-6 xl:gap-8">
          {/* Brand & Verified Contact Column */}
          <div className="min-[600px]:col-span-2 min-[600px]:grid min-[600px]:grid-cols-2 min-[600px]:items-start min-[600px]:gap-8 lg:col-span-4 lg:block lg:space-y-5">
            <div className="space-y-4 lg:space-y-5">
              <RenatusLogo surface="footer-dark" />
              <p className="max-w-sm text-sm leading-relaxed text-white/78">
                Bringing together medical oncology expertise, dedicated breast care, cancer prevention,
                and compassionate supportive care in Pune.
              </p>
            </div>

            <div className="mt-5 space-y-3 pt-1 text-sm text-white/85 min-[600px]:mt-0 lg:mt-0">
              <a
                href={HOSPITAL_INFO.phoneHref}
                className="flex items-center gap-2.5 transition-colors hover:text-gold"
              >
                <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{HOSPITAL_INFO.phoneDisplay}</span>
              </a>
              <a
                href={HOSPITAL_INFO.emailHref}
                className="flex items-center gap-2.5 transition-colors hover:text-gold"
              >
                <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{HOSPITAL_INFO.email}</span>
              </a>
              <a
                href={HOSPITAL_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 transition-colors hover:text-gold"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span className="leading-relaxed">{HOSPITAL_INFO.fullAddress}</span>
              </a>
            </div>
          </div>

          {/* About Column */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
              About
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {FOOTER_LINKS.about.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments Column */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
              Treatments
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {FOOTER_LINKS.treatments.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Experts & Resources Column */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
              Specialties &amp; Resources
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {FOOTER_LINKS.experts.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
              {FOOTER_LINKS.resources.slice(0, 3).map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Urgent Guidance Column */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link
                  to="/book-appointment"
                  className="inline-flex items-start gap-1.5 transition-colors hover:text-white"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="mt-1 h-3 w-3 shrink-0 text-gold" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-white">
                  Contact Centre
                </Link>
              </li>
              <li>
                <a
                  href={HOSPITAL_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-1.5 transition-colors hover:text-white"
                >
                  <MessageCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                  <span>WhatsApp Care Line</span>
                </a>
              </li>
            </ul>

            <div className="mt-6 rounded-xl border border-white/15 bg-white/[0.04] p-3.5 text-xs leading-relaxed text-white/80">
              <p className="flex items-center gap-1.5 font-semibold text-gold">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Emergencies</span>
              </p>
              <p className="mt-1">
                For acute medical emergencies, visit the nearest emergency hospital or call{' '}
                <strong className="whitespace-nowrap text-white">108 / 112</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* Legal & Bottom Bar */}
        <div className="flex flex-col items-start justify-between gap-3.5 pt-6 text-xs leading-relaxed text-white/75 sm:flex-row sm:items-center sm:pr-72 lg:pr-76">
          <p>
            © {CURRENT_YEAR} {HOSPITAL_INFO.name}, Pune. All rights reserved. Medical content on
            this site is informational and does not replace direct physician evaluation.
          </p>
          <div className="flex flex-wrap items-center gap-5 shrink-0">
            {FOOTER_LINKS.legal.map((item) => (
              <Link key={item.to} to={item.to} className="transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
