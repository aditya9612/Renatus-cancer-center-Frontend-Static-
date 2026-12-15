import { ArrowRight, CalendarCheck, CheckCircle2, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { TiltFrame } from '@/components/animations/TiltFrame';
import { DoctorCard } from '@/components/cards/DoctorCard';
import { DemoBadge } from '@/components/common/DemoBadge';
import { PageHero } from '@/components/common/PageHero';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { SectionHeading } from '@/components/common/SectionHeading';
import { DEMO_DOCTORS } from '@/data/doctors';
import { TREATMENT_BY_ID, TREATMENTS } from '@/data/treatments';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { AppointmentCtaSection } from '@/pages/home/AppointmentCtaSection';

interface TreatmentDetailPageProps {
  treatmentId: 'medical-oncology' | 'breast-cancer' | 'breast-surgery';
}

export default function TreatmentDetailPage({ treatmentId }: TreatmentDetailPageProps) {
  const treatment = TREATMENT_BY_ID[treatmentId];

  useDocumentMeta({
    title: `${treatment.title} | Renatus Cancer Centre`,
    description: treatment.overview,
    canonicalPath: treatment.route,
  });

  const relatedDoctors = DEMO_DOCTORS.filter((doc) => {
    if (treatmentId === 'breast-surgery') {
      return (
        doc.specialisation === 'Breast Surgeons' ||
        doc.specialisation === 'Medical Oncologists'
      );
    }
    if (treatmentId === 'breast-cancer') {
      return true;
    }
    return doc.specialisation === 'Medical Oncologists' || doc.specialisation === 'Nutritionists';
  }).slice(0, 3);

  const otherTreatments = TREATMENTS.filter((item) => item.id !== treatment.id).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={treatment.categoryGroup}
        title={treatment.title}
        description={treatment.shortDescription}
        breadcrumbs={[
          { label: 'Treatments', to: '/treatments' },
          { label: treatment.title },
        ]}
        badge={<DemoBadge label="Illustrative Editorial Media" variant="navy" />}
      />

      <section className="section-padding bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <Reveal direction="left" className="lg:col-span-6">
              <TiltFrame maxTilt={3}>
                <div className="overflow-hidden rounded-2xl editorial-shadow">
                  <ResponsiveImage
                    src={treatment.image}
                    alt={treatment.imageAlt}
                    aspectClassName="aspect-[4/3]"
                  />
                </div>
              </TiltFrame>

              <div className="mt-6 rounded-2xl border border-border-subtle bg-soft-white p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-teal">
                  <Users className="h-4 w-4" />
                  <span>Coordinated Care Roles</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {treatment.careTeamRoles.map((role) => (
                    <span
                      key={role}
                      className="rounded-full border border-navy/15 bg-white px-3.5 py-1.5 text-xs font-medium text-navy"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="space-y-8 lg:col-span-6">
              <div>
                <SectionHeading
                  eyebrow="Clinical Overview"
                  title={`How We Approach ${treatment.title}`}
                  description={treatment.overview}
                />
              </div>

              <div className="rounded-2xl border border-border-subtle bg-soft-white p-6 sm:p-7">
                <h3 className="font-serif text-xl font-semibold text-navy">Key Focus Areas</h3>
                <ul className="mt-4 space-y-3">
                  {treatment.keyFocusAreas.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-ink">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border-subtle bg-white p-6 sm:p-7">
                <h3 className="font-serif text-xl font-semibold text-navy">
                  What Patients & Families Can Expect
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {treatment.patientExpectations.map((exp) => (
                    <li key={exp} className="flex items-start gap-2.5 text-sm text-muted">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      <span>{exp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  to={`/book-appointment?department=${encodeURIComponent(treatment.title)}`}
                  className="btn-shimmer inline-flex items-center gap-2 rounded-lg bg-navy px-6 py-3.5 text-xs font-medium uppercase tracking-[0.12em] text-white transition hover:bg-teal"
                >
                  <CalendarCheck className="h-4 w-4 text-gold" />
                  <span>Book {treatment.title} Consultation</span>
                </Link>
                <Link
                  to="/treatments/nutrition-and-supportive-care"
                  className="inline-flex items-center gap-2 rounded-lg border border-navy/20 bg-soft-white px-5 py-3.5 text-xs font-medium uppercase tracking-[0.12em] text-navy transition hover:border-teal"
                >
                  <span>Explore Supportive Care</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Related Specialists */}
      <section className="section-padding bg-soft-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              {relatedDoctors.some((doc) => doc.isDemoProfile) && (
                <div className="mb-3">
                  <DemoBadge label="Includes Demo Profiles" />
                </div>
              )}
              <h2 className="font-serif text-3xl font-semibold text-navy">
                Related Specialist Pathways
              </h2>
            </div>
            <Link
              to="/experts"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-teal hover:text-navy"
            >
              <span>View All Experts</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {relatedDoctors.map((doc) => (
              <DoctorCard key={doc.id} doctor={doc} />
            ))}
          </div>

          <div className="mt-14 border-t border-border-subtle pt-10">
            <h3 className="font-serif text-xl font-semibold text-navy">
              Other Confirmed Services
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {otherTreatments.map((other) => (
                <Link
                  key={other.id}
                  to={other.route}
                  className="group rounded-xl border border-border-subtle bg-white p-5 transition hover:border-teal/40"
                >
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-teal">
                    {other.categoryGroup}
                  </span>
                  <h4 className="mt-1 font-serif text-lg font-semibold text-navy group-hover:text-teal">
                    {other.title}
                  </h4>
                  <p className="mt-1 text-xs text-muted line-clamp-2">{other.shortDescription}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AppointmentCtaSection />
    </>
  );
}
