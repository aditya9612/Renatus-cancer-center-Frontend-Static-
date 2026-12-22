import { ArrowRight, CalendarCheck, CheckCircle2, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { DoctorCard } from '@/components/cards/DoctorCard';
import { DepartmentCareCard } from '@/components/common/DepartmentCareCard';
import { PageHero } from '@/components/common/PageHero';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { SectionHeading } from '@/components/common/SectionHeading';
import { VERIFIED_DOCTORS } from '@/data/doctors';
import { TREATMENT_BY_ID, TREATMENTS } from '@/data/treatments';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { useInView } from '@/hooks/useInView';
import { AppointmentCtaSection } from '@/pages/home/AppointmentCtaSection';
import { cn } from '@/utils/cn';

interface TreatmentDetailPageProps {
  treatmentId: 'medical-oncology' | 'breast-cancer' | 'breast-surgery';
}

export default function TreatmentDetailPage({ treatmentId }: TreatmentDetailPageProps) {
  const treatment = TREATMENT_BY_ID[treatmentId];
  const { ref: relatedRef, inView: relatedInView } = useInView<HTMLDivElement>();

  useDocumentMeta({
    title: `${treatment.title} | Renatus Cancer Centre`,
    description: treatment.overview,
    canonicalPath: treatment.route,
    image: treatment.image,
  });

  const relatedDoctors = VERIFIED_DOCTORS.filter((doc) => {
    if (treatmentId === 'breast-surgery') {
      return doc.specialisation === 'Breast Surgeons';
    }
    if (treatmentId === 'breast-cancer') {
      return (
        doc.specialisation === 'Breast Surgeons' ||
        doc.specialisation === 'Medical Oncologists' ||
        doc.specialisation === 'Psychology'
      );
    }
    return doc.specialisation === 'Medical Oncologists';
  });

  const relatedDepartmentFallback =
    treatmentId === 'breast-surgery' || treatmentId === 'breast-cancer'
      ? (['Breast Surgeons'] as const)
      : ([] as const);

  const otherTreatments = TREATMENTS.filter((item) => item.id !== treatment.id).slice(0, 3);
  const totalPathwaysCount = relatedDoctors.length + relatedDepartmentFallback.length;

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
      />

      <section className="section-padding bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <Reveal direction="curtain" className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-border-subtle editorial-shadow">
                <ResponsiveImage
                  src={treatment.image}
                  alt={treatment.imageAlt}
                  sizes="(min-width: 1024px) 580px, 95vw"
                  aspectClassName="aspect-[4/3]"
                  imgClassName={treatment.id === 'breast-cancer' ? 'object-[50%_20%]' : 'object-center'}
                  priority
                />
              </div>

              <div className="mt-6 rounded-2xl border border-border-subtle bg-soft-white p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-teal-dark">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  <span>Coordinated Care Roles</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {treatment.careTeamRoles.map((role) => (
                    <span
                      key={role}
                      className="rounded-lg border border-border-subtle bg-white px-3.5 py-1.5 text-xs font-medium text-navy"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal direction="up" delay={80} className="space-y-8 lg:col-span-6">
              <div>
                <SectionHeading
                  eyebrow="Clinical Overview"
                  title={`How We Approach ${treatment.title}`}
                  description={treatment.overview}
                />
              </div>

              <div className="rounded-2xl border border-border-subtle bg-soft-white p-5 sm:p-7">
                <h3 className="font-serif text-[clamp(1.15rem,1.05rem+0.4vw,1.3rem)] font-semibold text-navy">Key Focus Areas</h3>
                <ul className="mt-4 space-y-3">
                  {treatment.keyFocusAreas.map((point) => (
                    <li key={point} className="text-fluid-body flex items-start gap-3 leading-relaxed text-ink">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-teal-dark" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border-subtle bg-white p-5 sm:p-7">
                <h3 className="font-serif text-[clamp(1.15rem,1.05rem+0.4vw,1.3rem)] font-semibold text-navy">
                  What Patients &amp; Families Can Expect
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {treatment.patientExpectations.map((exp) => (
                    <li key={exp} className="text-fluid-body flex items-start gap-2.5 leading-relaxed text-muted">
                      <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                      <span>{exp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  to={`/book-appointment?department=${encodeURIComponent(treatment.title)}`}
                  className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-navy px-6 py-3.5 text-xs font-medium uppercase tracking-[0.12em] text-white hover:bg-teal"
                >
                  <CalendarCheck className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>Book {treatment.title} Consultation</span>
                </Link>
                <Link
                  to="/treatments/nutrition-and-supportive-care"
                  className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border-subtle bg-soft-white px-5 py-3.5 text-xs font-medium uppercase tracking-[0.12em] text-navy hover:border-teal"
                >
                  <span>Explore Supportive Care</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-padding bg-soft-neutral/55">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-fluid-section-h2 font-serif font-semibold leading-tight text-navy">
              Related Specialist Pathways
            </h2>
            <Link
              to="/experts"
              className="group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-teal-dark hover:text-navy"
            >
              <span>View All Experts</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div
            ref={relatedRef}
            data-direction="up"
            data-visible={relatedInView ? 'true' : 'false'}
            className={cn(
              'renatus-reveal mt-8 grid grid-cols-1 gap-5',
              totalPathwaysCount === 1
                ? 'max-w-md'
                : totalPathwaysCount === 2
                  ? 'min-[600px]:grid-cols-2 lg:max-w-4xl'
                  : 'min-[600px]:grid-cols-2 lg:grid-cols-3',
            )}
          >
            {relatedDoctors.map((doc) => (
              <DoctorCard key={doc.id} doctor={doc} />
            ))}
            {relatedDepartmentFallback.map((spec) => (
              <DepartmentCareCard key={spec} specialty={spec} />
            ))}
          </div>

          <div className="mt-10 border-t border-border-subtle pt-8">
            <h3 className="font-serif text-[clamp(1.15rem,1.05rem+0.4vw,1.35rem)] font-semibold text-navy">
              Other Confirmed Services
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-4 min-[600px]:grid-cols-2 lg:grid-cols-3">
              {otherTreatments.map((other) => (
                <Link
                  key={other.id}
                  to={other.route}
                  className="group rounded-xl border border-border-subtle bg-white p-5 transition hover:border-teal/45 hover:editorial-shadow"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-teal-dark">
                    {other.categoryGroup}
                  </span>
                  <h4 className="mt-1 font-serif text-lg font-semibold text-navy group-hover:text-teal-dark">
                    {other.title}
                  </h4>
                  <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-muted">{other.shortDescription}</p>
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
