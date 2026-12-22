import { Phone, Mail, MapPin, Clock, ShieldCheck } from 'lucide-react';
import { PageHero } from '@/components/common/PageHero';
import { BookingProvider, useBooking } from '@/contexts/BookingContext';
import { BookingProgress } from '@/components/booking/BookingProgress';
import { DepartmentSelector } from '@/components/booking/DepartmentSelector';
import { DoctorSelector } from '@/components/booking/DoctorSelector';
import { AppointmentCalendar } from '@/components/booking/AppointmentCalendar';
import { TimeSlotSelector } from '@/components/booking/TimeSlotSelector';
import { PatientDetailsForm } from '@/components/booking/PatientDetailsForm';
import { BookingReview } from '@/components/booking/BookingReview';
import { HOSPITAL_INFO } from '@/data/hospital';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Reveal } from '@/components/animations/Reveal';

function BookingContent() {
  const { state } = useBooking();
  const { currentStep } = state;

  return (
    <div className="rounded-2xl border border-border-subtle bg-white p-5 sm:p-8 editorial-shadow">
      <BookingProgress />
      
      {currentStep === 'department' && <DepartmentSelector />}
      {currentStep === 'doctor' && <DoctorSelector />}
      {currentStep === 'date' && <AppointmentCalendar />}
      {currentStep === 'time' && <TimeSlotSelector />}
      {currentStep === 'patient-info' && <PatientDetailsForm />}
      {currentStep === 'review' && <BookingReview />}
    </div>
  );
}

export default function NewBookAppointmentPage() {
  useDocumentMeta({
    title: 'Book an Appointment | Renatus Cancer Centre',
    description:
      'Book your outpatient consultation at Renatus Cancer Centre in Pune. Choose your department, doctor, and preferred time slot.',
    canonicalPath: '/book-appointment',
  });

  const [emailUser, emailDomain] = HOSPITAL_INFO.email.split('@');

  return (
    <>
      <PageHero
        eyebrow="Consultation Scheduling"
        title="Book an Appointment"
        description="Choose your department, doctor, and preferred time slot. Our reception team will confirm your appointment based on availability."
        breadcrumbs={[{ label: 'Book Appointment' }]}
      />

      <section className="section-padding bg-soft-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <Reveal direction="up" delay={50} className="lg:col-span-8">
              <BookingProvider>
                <BookingContent />
              </BookingProvider>
            </Reveal>

            <Reveal direction="up" delay={110} className="lg:col-span-4">
              <aside className="space-y-6">
                {/* Contact Information */}
                <div className="space-y-4 rounded-2xl border border-border-subtle bg-white p-5 editorial-shadow sm:p-6">
                  <h2 className="font-serif text-xl font-semibold text-navy">
                    Direct Reception Desk
                  </h2>
                  <p className="text-[13px] leading-relaxed text-muted">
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
                    <div className="flex items-start gap-2.5 text-[13px] leading-relaxed text-muted">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" aria-hidden="true" />
                      <span>{HOSPITAL_INFO.fullAddress}</span>
                    </div>
                  </div>

                  <div className="border-t border-border-subtle pt-4 text-[13px] leading-relaxed text-muted">
                    <p className="flex items-center gap-1.5 font-semibold text-navy">
                      <Clock className="h-3.5 w-3.5 text-teal-dark" aria-hidden="true" />
                      <span>OPD Timings &amp; Confirmation</span>
                    </p>
                    <p className="mt-1.5">
                      Selected time slots indicate your preference and require confirmation from our reception 
                      desk based on specialist OPD schedules.
                    </p>
                  </div>
                </div>

                {/* What to Bring */}
                <div className="rounded-2xl border border-navy/15 bg-navy p-5 text-white editorial-shadow sm:p-6">
                  <ShieldCheck className="h-6 w-6 text-gold" aria-hidden="true" />
                  <h3 className="mt-3 font-serif text-lg font-semibold text-white">
                    What to Bring to Your Visit
                  </h3>
                  <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-white/85">
                    <li>· Prior pathology or biopsy reports</li>
                    <li>· Ultrasound, mammography, CT, MRI, or PET-CT films/CDs</li>
                    <li>· Current prescription and medication list</li>
                    <li>· Any specific questions noted down for your specialist</li>
                  </ul>
                </div>

                {/* Help Notice */}
                <div className="rounded-xl border border-teal/25 bg-teal/5 p-5 text-[13px] leading-relaxed text-navy">
                  <h3 className="font-semibold text-teal-dark">Need Help?</h3>
                  <p className="mt-2">
                    If you have any questions about booking or need assistance, 
                    our reception team is available to guide you through the process.
                  </p>
                  <a
                    href={HOSPITAL_INFO.phoneHref}
                    className="mt-3 inline-flex items-center gap-1.5 font-semibold text-teal-dark hover:text-teal"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Call {HOSPITAL_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
