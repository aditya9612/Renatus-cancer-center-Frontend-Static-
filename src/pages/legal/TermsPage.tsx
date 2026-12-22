import { PageHero } from '@/components/common/PageHero';
import { HOSPITAL_INFO, OPD_SCHEDULE_POLICY } from '@/data/hospital';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

export default function TermsPage() {
  useDocumentMeta({
    title: 'Terms & Conditions | Renatus Cancer Centre',
    description: 'Website terms of use, medical information disclaimer, and consultation request guidelines for Renatus Cancer Centre.',
    canonicalPath: '/terms-and-conditions',
  });

  return (
    <>
      <PageHero
        eyebrow="Legal Information"
        title="Terms & Conditions"
        description="Informational scope, medical disclaimer, and appointment coordination guidelines for visitors to Renatus Cancer Centre."
        breadcrumbs={[{ label: 'Terms & Conditions' }]}
      />

      <section className="section-padding bg-white">
        <div className="text-fluid-lead mx-auto max-w-3xl space-y-7 px-4 leading-[1.76] text-ink sm:px-6 lg:px-8">
          <div>
            <h2 className="text-fluid-panel-h2 font-serif font-semibold text-navy">
              1. Medical Information Disclaimer
            </h2>
            <p className="mt-2.5 text-muted">
              All treatment descriptions, cancer awareness articles, preventive guidance, and FAQs on
              this website are offered purely for general educational understanding. They do not
              establish a doctor-patient relationship or substitute for an in-person clinical
              evaluation by a qualified specialist.
            </p>
          </div>

          <div>
            <h2 className="text-fluid-panel-h2 font-serif font-semibold text-navy">
              2. Appointment Requests &amp; OPD Confirmation
            </h2>
            <p className="mt-2.5 text-muted">
              {OPD_SCHEDULE_POLICY.confirmationDisclaimer} For direct confirmation, contact{' '}
              <a href={HOSPITAL_INFO.phoneHref} className="font-medium text-teal underline">
                {HOSPITAL_INFO.phoneDisplay}
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-fluid-panel-h2 font-serif font-semibold text-navy">
              3. Emergency &amp; Urgent Guidance
            </h2>
            <p className="mt-2.5 text-muted">
              For life-threatening emergencies, call national helplines <strong>108</strong> or{' '}
              <strong>112</strong> or proceed to the nearest emergency hospital immediately.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
