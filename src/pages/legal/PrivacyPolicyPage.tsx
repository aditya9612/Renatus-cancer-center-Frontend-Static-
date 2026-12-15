import { PageHero } from '@/components/common/PageHero';
import { HOSPITAL_INFO } from '@/data/hospital';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

export default function PrivacyPolicyPage() {
  useDocumentMeta({
    title: 'Privacy Policy | Renatus Cancer Centre',
    description: 'Frontend demonstration privacy notice and data handling principles for Renatus Cancer Centre.',
    canonicalPath: '/privacy-policy',
  });

  return (
    <>
      <PageHero
        eyebrow="Legal & Privacy"
        title="Privacy Policy"
        description="Transparent privacy notice covering this frontend demonstration site and direct hospital communication."
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />

      <section className="section-padding bg-white">
        <div className="mx-auto max-w-4xl space-y-8 px-4 text-sm leading-relaxed text-ink sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-gold/40 bg-gold/10 p-5 text-navy">
            <strong>Frontend Demonstration Status:</strong> This application currently runs without a
            live backend database or transmission server. Entries typed into appointment or contact
            preview forms stay strictly in local browser memory during your session and are not sent
            to Renatus Cancer Centre.
          </div>

          <div>
            <h2 className="font-serif text-2xl font-semibold text-navy">1. Information Scope</h2>
            <p className="mt-2 text-muted">
              Once connected to verified hospital backend services in a future phase, consultation
              inquiries will be handled strictly for appointment coordination, clinical preparation,
              and patient communication under applicable Indian healthcare and digital privacy norms.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-semibold text-navy">
              2. Do Not Submit Sensitive Records Here
            </h2>
            <p className="mt-2 text-muted">
              Please avoid sharing confidential diagnostic reports through unverified preview forms.
              For clinical inquiries, contact Renatus Cancer Centre directly via{' '}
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
        </div>
      </section>
    </>
  );
}
