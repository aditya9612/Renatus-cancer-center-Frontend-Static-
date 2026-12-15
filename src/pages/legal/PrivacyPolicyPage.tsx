import { EmergencyNotice } from '@/components/common/EmergencyNotice';
import { PageHero } from '@/components/common/PageHero';
import { ENV } from '@/config/environment';
import { HOSPITAL_INFO } from '@/data/hospital';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

export default function PrivacyPolicyPage() {
  useDocumentMeta({
    title: 'Privacy Policy | Renatus Cancer Centre',
    description: 'Patient privacy principles and website communication notice for Renatus Cancer Centre, Pune.',
    canonicalPath: '/privacy-policy',
  });

  return (
    <>
      <PageHero
        eyebrow="Legal & Privacy"
        title="Privacy Policy"
        description="Patient privacy principles governing website inquiries and direct clinical communication at Renatus Cancer Centre."
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />

      <section className="section-padding bg-white">
        <div className="mx-auto max-w-4xl space-y-8 px-4 text-sm leading-relaxed text-ink sm:px-6 lg:px-8">
          {!ENV.isAppointmentApiConfigured && (
            <div className="rounded-2xl border border-teal/25 bg-soft-white p-5 text-navy">
              <strong>Online Form Connection Notice:</strong> Until live backend scheduling is
              activated, details entered in appointment or contact forms stay solely in your
              current browser session and are not transmitted to external servers. To schedule a
              consultation immediately, please contact reception on{' '}
              <a href={HOSPITAL_INFO.phoneHref} className="font-semibold text-teal underline">
                {HOSPITAL_INFO.phoneDisplay}
              </a>
              .
            </div>
          )}

          <div>
            <h2 className="font-serif text-2xl font-semibold text-navy">1. Information Scope</h2>
            <p className="mt-2 text-muted">
              Consultation requests and contact details shared with Renatus Cancer Centre are used
              strictly for appointment coordination, clinical preparation, and patient communication
              in accordance with applicable Indian healthcare and digital privacy standards.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-semibold text-navy">
              2. Protection of Clinical Records
            </h2>
            <p className="mt-2 text-muted">
              Please avoid entering sensitive diagnostic attachments or confidential medical
              histories into general inquiry fields. Bring physical or digital reports directly to
              your outpatient consultation, or coordinate with reception via{' '}
              <a href={HOSPITAL_INFO.phoneHref} className="font-medium text-teal underline">
                {HOSPITAL_INFO.phoneDisplay}
              </a>{' '}
              or{' '}
              <a href={HOSPITAL_INFO.emailHref} className="font-medium text-teal underline">
                {HOSPITAL_INFO.email}
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-semibold text-navy">3. Hospital Address</h2>
            <p className="mt-2 text-muted">{HOSPITAL_INFO.fullAddress}</p>
          </div>

          <EmergencyNotice />
        </div>
      </section>
    </>
  );
}
