import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import type { CSSProperties } from 'react';
import { Reveal } from '@/components/animations/Reveal';
import { EmergencyNotice } from '@/components/common/EmergencyNotice';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ContactForm } from '@/components/forms/ContactForm';
import { HOSPITAL_INFO } from '@/data/hospital';

export function ContactSection() {
  const [emailUser, emailDomain] = HOSPITAL_INFO.email.split('@');

  return (
    <section aria-labelledby="contact-location-heading" className="section-padding scroll-mt-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <SectionHeading
            headingId="contact-location-heading"
            eyebrow="Contact & Location"
            title="Visit Renatus Cancer Centre in Pune"
            description="Reach our reception desk directly by telephone or email, or explore directions to our Parvati Paytha centre near Saras Baug Road."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Reveal direction="up" delay={60} className="renatus-stagger-parent space-y-6 lg:col-span-5">
            <div className="space-y-5 rounded-2xl border border-border-subtle bg-soft-white p-5 editorial-shadow sm:p-7">
              <div
                style={{ '--stagger-idx': 0 } as CSSProperties}
                className="renatus-stagger-item group flex items-start gap-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal/20 bg-white text-teal-dark transition-all duration-200 group-hover:scale-105 group-hover:border-teal/45">
                  <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Reception Care Line
                  </p>
                  <a
                    href={HOSPITAL_INFO.phoneHref}
                    className="mt-1 block font-serif text-xl font-semibold text-navy transition hover:text-teal-dark"
                  >
                    {HOSPITAL_INFO.phoneDisplay}
                  </a>
                  <p className="mt-0.5 text-xs text-muted">Click to call hospital reception</p>
                </div>
              </div>

              <div
                style={{ '--stagger-idx': 1 } as CSSProperties}
                className="renatus-stagger-item group flex items-start gap-4 border-t border-border-subtle pt-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal/20 bg-white text-teal-dark transition-all duration-200 group-hover:scale-105 group-hover:border-teal/45">
                  <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Email
                  </p>
                  <a
                    href={HOSPITAL_INFO.emailHref}
                    className="mt-1 block break-words font-serif text-lg font-semibold text-navy transition hover:text-teal-dark"
                  >
                    {emailUser}@<wbr />{emailDomain}
                  </a>
                </div>
              </div>

              <div
                style={{ '--stagger-idx': 2 } as CSSProperties}
                className="renatus-stagger-item group flex items-start gap-4 border-t border-border-subtle pt-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal/20 bg-white text-teal-dark transition-all duration-200 group-hover:scale-105 group-hover:border-teal/45">
                  <Clock className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                    OPD Coordination
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink">
                    {HOSPITAL_INFO.visitingHoursNote}
                  </p>
                </div>
              </div>

              <div
                style={{ '--stagger-idx': 3 } as CSSProperties}
                className="renatus-stagger-item group flex items-start gap-4 border-t border-border-subtle pt-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal/20 bg-white text-teal-dark transition-all duration-200 group-hover:scale-105 group-hover:border-teal/45">
                  <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Address
                  </p>
                  <address className="mt-1 not-italic text-sm leading-relaxed text-ink">
                    {HOSPITAL_INFO.addressLine1}
                    <br />
                    {HOSPITAL_INFO.addressLine2}
                  </address>
                  <a
                    href={HOSPITAL_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-teal-dark hover:text-navy"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <EmergencyNotice compact />

            <div className="overflow-hidden rounded-2xl border border-border-subtle bg-white editorial-shadow">
              <div className="flex items-center justify-between border-b border-border-subtle bg-soft-white px-5 py-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy">
                  Location Map · Parvati Paytha, Pune
                </span>
                <span className="text-[11px] font-medium tabular-nums text-muted">411009</span>
              </div>
              <iframe
                title="Renatus Cancer Centre Pune Location Map"
                src={HOSPITAL_INFO.openStreetMapEmbedUrl}
                loading="lazy"
                className="h-52 w-full border-0"
              />
            </div>
          </Reveal>

          <Reveal direction="up" delay={120} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
