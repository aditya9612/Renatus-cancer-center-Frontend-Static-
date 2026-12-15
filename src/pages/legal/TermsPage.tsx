import { PageHero } from '@/components/common/PageHero';
import { HOSPITAL_INFO } from '@/data/hospital';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

export default function TermsPage() {
  useDocumentMeta({
    title: 'Terms & Conditions | Renatus Cancer Centre',
    description: 'Website terms of use and medical information disclaimer for Renatus Cancer Centre.',
    canonicalPath: '/terms-and-conditions',
  });

  return (
    <>
      <PageHero
        eyebrow="Legal Information"
        title="Terms & Conditions"
        description="Informational scope, medical disclaimer, and frontend preview guidelines for visitors to the Renatus Cancer Centre website."
        breadcrumbs={[{ label: 'Terms & Conditions' }]}
      />

      <section className="section-padding bg-white">
        <div className="mx-auto max-w-4xl space-y-8 px-4 text-sm leading-relaxed text-ink sm:px-6 lg:px-8">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-navy">
              1. Medical Information Disclaimer
            </h2>
            <p className="mt-2 text-muted">
              All treatment descriptions, cancer awareness blogs, preventive guidance, and FAQs on
              this website are offered purely for general educational understanding. They do not
              establish a doctor-patient relationship or substitute for an in-person clinical
              evaluation by a qualified specialist.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-semibold text-navy">
              2. Demonstration Content Notice
            </h2>
            <p className="mt-2 text-muted">
              Sample doctor profiles, patient stories, event listings, and illustrative facility
              visuals labelled as demonstration content are included solely to showcase UI layout and
              functionality during this frontend phase.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-semibold text-navy">
              3. Emergency & Urgent Guidance
            </h2>
            <p className="mt-2 text-muted">
              Online request forms must never be used for medical emergencies. Please contact nearby
              emergency services immediately for urgent symptoms, or reach our reception desk at{' '}
              <a href={HOSPITAL_INFO.phoneHref} className="font-medium text-teal underline">
                {HOSPITAL_INFO.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
