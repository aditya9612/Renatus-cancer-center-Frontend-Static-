import { Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { EmergencyNotice } from '@/components/common/EmergencyNotice';
import { PageHero } from '@/components/common/PageHero';
import { AppointmentForm } from '@/components/forms/AppointmentForm';
import { FINANCIAL_GUIDANCE, HOSPITAL_INFO, OPD_SCHEDULE_POLICY } from '@/data/hospital';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

export default function BookAppointmentPage() {
  useDocumentMeta({
    title: 'Book an Appointment | Renatus Cancer Centre',
    description:
      'Request an outpatient consultation at Renatus Cancer Centre in Pune or call reception directly on 9403319191.',
    canonicalPath: '/book-appointment',
  });

  const [searchParams] = useSearchParams();
  const initialDepartment = searchParams.get('department') ?? '';
  const initialDoctor = searchParams.get('doctor') ?? '';
  const initialDate = searchParams.get('date') ?? '';
  const [emailUser, emailDomain] = HOSPITAL_INFO.email.split('@');

  return (
    <>
      <PageHero
        eyebrow="Consultation Scheduling"
        title="Book an Appointment"
        description="Submit your preferred department, date, and time window below, or reach our Pune hospital reception directly by phone or email to confirm your OPD slot."
        breadcrumbs={[{ label: 'Book Appointment' }]}
      />

      <section className="section-padding bg-soft-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="up">
            <EmergencyNotice className="mb-8" />
          </Reveal>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal direction="up" delay={50} className="lg:col-span-8">
              <AppointmentForm
                initialDepartment={initialDepartment}
                initialDoctor={initialDoctor}
                initialDate={initialDate}
              />
            </Reveal>

            <Reveal direction="up" delay={110} className="lg:col-span-4">
              <aside className="space-y-6">
                <div className="space-y-5 rounded-2xl border border-border-subtle bg-white p-6 editorial-shadow">
                  <h2 className="font-serif text-xl font-semibold text-navy">
                    Direct Reception Desk
                  </h2>
                  <p className="text-xs leading-relaxed text-muted">
                    For immediate appointment confirmation or urgent outpatient coordination in Pune,
                    reach our care desk directly:
                  </p>

                  <div className="space-y-3 border-t border-border-subtle pt-4 text-sm">
                    <a
                      href={HOSPITAL_INFO.phoneHref}
                      className="flex items-center gap-2.5 font-medium text-navy transition hover:text-teal-dark"
                    >
                      <Phone className="h-4 w-4 text-teal-dark" aria-hidden="true" />
                      <span>{HOSPITAL_INFO.phoneDisplay}</span>
                    </a>
                    <a
                      href={HOSPITAL_INFO.emailHref}
                      className="flex items-start gap-2.5 break-words text-sm text-navy transition hover:text-teal-dark"
                    >
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" aria-hidden="true" />
                      <span className="min-w-0 flex-1">
                        {emailUser}@<wbr />{emailDomain}
                      </span>
                    </a>
                    <div className="flex items-start gap-2.5 text-xs leading-relaxed text-muted">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" aria-hidden="true" />
                      <span>{HOSPITAL_INFO.fullAddress}</span>
                    </div>
                  </div>

                  <div className="border-t border-border-subtle pt-4 text-xs leading-relaxed text-muted">
                    <p className="flex items-center gap-1.5 font-semibold text-navy">
                      <Clock className="h-3.5 w-3.5 text-teal-dark" aria-hidden="true" />
                      <span>OPD Timings &amp; Confirmation</span>
                    </p>
                    <p className="mt-1.5">{OPD_SCHEDULE_POLICY.confirmationDisclaimer}</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-navy/15 bg-navy p-6 text-white editorial-shadow">
                  <ShieldCheck className="h-6 w-6 text-gold" aria-hidden="true" />
                  <h3 className="mt-3 font-serif text-lg font-semibold text-white">
                    What to Bring to Your Visit
                  </h3>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-white/85">
                    <li>· Prior pathology or biopsy reports</li>
                    <li>· Ultrasound, mammography, CT, MRI, or PET-CT films/CDs</li>
                    <li>· Current prescription and medication list</li>
                    <li>· Any specific questions noted down for your specialist</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-border-subtle bg-soft-neutral/60 p-6 text-xs leading-relaxed text-ink">
                  <h3 className="font-serif text-base font-semibold text-navy">
                    {FINANCIAL_GUIDANCE.title}
                  </h3>
                  <p className="mt-2 text-muted">{FINANCIAL_GUIDANCE.summary}</p>
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
