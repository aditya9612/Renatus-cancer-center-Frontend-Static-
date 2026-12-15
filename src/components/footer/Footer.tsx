import { AlertTriangle, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RenatusLogo } from '@/components/common/RenatusLogo';
import { HOSPITAL_INFO } from '@/data/hospital';
import { FOOTER_LINKS } from '@/data/navigation';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-6 sm:pb-10 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Verified Contact Column */}
          <div className="space-y-5 lg:col-span-4">
            <RenatusLogo surface="footer-dark" />
            <p className="max-w-sm text-sm leading-relaxed text-white/80">
              Bringing together medical oncology expertise, dedicated breast care, cancer prevention,
              and compassionate supportive care in Pune.
            </p>

            <div className="space-y-3 pt-1 text-sm text-white/85">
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
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold">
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
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold">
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
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold">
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
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/book-appointment" className="transition-colors hover:text-white">
                  Book Appointment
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
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>WhatsApp Care Line</span>
                </a>
              </li>
            </ul>

            <div className="mt-6 rounded-xl border border-white/15 bg-white/5 p-3.5 text-xs leading-relaxed text-white/80">
              <p className="flex items-center gap-1.5 font-semibold text-gold">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Emergencies</span>
              </p>
              <p className="mt-1">
                For acute medical emergencies, visit the nearest emergency hospital or call{' '}
                <strong className="text-white">108 / 112</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* Legal & Bottom Bar */}
        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-white/70 sm:flex-row sm:items-center">
          <p>
            © {CURRENT_YEAR} {HOSPITAL_INFO.name}, Pune. All rights reserved. Medical content on
            this site is informational and does not replace direct physician evaluation.
          </p>
          <div className="flex flex-wrap items-center gap-5">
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
