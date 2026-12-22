import {
  ArrowLeft,
  Award,
  BriefcaseMedical,
  CalendarCheck,
  CheckCircle2,
  Clock,
  GraduationCap,
  Languages,
  Quote,
} from 'lucide-react';
import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { PageHero } from '@/components/common/PageHero';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { ENV } from '@/config/environment';
import { VERIFIED_DOCTORS } from '@/data/doctors';
import { HOSPITAL_INFO } from '@/data/hospital';
import { SPECIALTY_DIRECTORY_META } from '@/data/specialties';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import NotFoundPage from '@/pages/legal/NotFoundPage';

export default function DoctorDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const doctor = VERIFIED_DOCTORS.find((item) => item.slug === slug);

  const physicianSchema = useMemo(() => {
    if (!doctor) return undefined;
    return {
      '@context': 'https://schema.org',
      '@type': 'Physician',
      name: doctor.name,
      description: doctor.bio,
      medicalSpecialty: doctor.specialisationLabel ?? doctor.specialisation,
      image: `${ENV.siteUrl}${doctor.image}`,
      url: `${ENV.siteUrl}/experts/${doctor.slug}`,
      worksFor: {
        '@type': 'MedicalClinic',
        name: HOSPITAL_INFO.name,
        url: ENV.siteUrl,
      },
    };
  }, [doctor]);

  useDocumentMeta({
    title: doctor ? `${doctor.name} | Renatus Cancer Centre` : 'Specialist Not Found',
    description: doctor
      ? `${doctor.roleTitle} — ${doctor.qualification}. Medical specialist at Renatus Cancer Centre, Pune.`
      : 'Requested specialist profile was not found.',
    canonicalPath: doctor ? `/experts/${doctor.slug}` : '/experts',
    image: doctor?.image,
    noindex: !doctor,
    structuredData: physicianSchema,
  });

  if (!doctor) {
    return <NotFoundPage />;
  }

  const departmentQuery =
    SPECIALTY_DIRECTORY_META[doctor.specialisation]?.bookingDepartment ?? 'Medical Oncology';
  const displaySpecialisation = doctor.specialisationLabel ?? doctor.specialisation;

  return (
    <>
      <PageHero
        eyebrow={displaySpecialisation}
        title={doctor.name}
        description={`${doctor.roleTitle} · ${doctor.qualification}`}
        breadcrumbs={[
          { label: 'Our Experts', to: '/experts' },
          { label: doctor.name },
        ]}
      />

      <section className="section-padding bg-soft-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Link
              to="/experts"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-teal-dark hover:text-navy"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to All Experts</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <Reveal direction="up" className="lg:col-span-4">
              <div className="overflow-hidden rounded-2xl border border-border-subtle bg-white editorial-shadow min-[600px]:grid min-[600px]:grid-cols-12 lg:block">
                <ResponsiveImage
                  src={doctor.image}
                  alt={doctor.imageAlt}
                  sizes="(min-width: 1024px) 380px, (min-width: 600px) 42vw, 94vw"
                  aspectClassName="aspect-[4/5] min-[600px]:col-span-5 min-[600px]:aspect-auto min-[600px]:min-h-[340px] min-[600px]:h-full lg:aspect-[4/5] lg:min-h-0 lg:h-auto"
                  imgClassName={
                    doctor.profileFocalPointClass ?? doctor.focalPointClass ?? 'object-[50%_12%]'
                  }
                  priority
                />
                <div className="space-y-4 p-5 min-[600px]:col-span-7 min-[600px]:flex min-[600px]:flex-col min-[600px]:justify-between sm:p-6 lg:block">
                  <div className="flex items-start gap-3 text-[13px] text-muted">
                    <BriefcaseMedical className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-navy">Specialization</p>
                      <p className="mt-0.5">{displaySpecialisation}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 border-t border-border-subtle pt-4 text-[13px] text-muted">
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-navy">Professional Designation</p>
                      <p className="mt-0.5">{doctor.roleTitle}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 border-t border-border-subtle pt-4 text-[13px] text-muted">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-navy">Consultation Availability</p>
                      <p className="mt-0.5">{doctor.consultationDays}</p>
                    </div>
                  </div>
                  {doctor.languages.length > 0 && (
                    <div className="flex items-start gap-3 border-t border-border-subtle pt-4 text-[13px] text-muted">
                      <Languages className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-navy">Consultation Languages</p>
                        <p className="mt-0.5">{doctor.languages.join(', ')}</p>
                      </div>
                    </div>
                  )}

                  <Link
                    to={`/book-appointment?department=${encodeURIComponent(
                      departmentQuery,
                    )}&doctor=${encodeURIComponent(doctor.name)}`}
                    className="btn-press inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-navy px-4 py-3 text-xs font-medium uppercase tracking-[0.12em] text-white hover:bg-teal"
                  >
                    <CalendarCheck className="h-4 w-4 text-gold" aria-hidden="true" />
                    <span>Request Consultation</span>
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal direction="up" delay={80} className="space-y-6 lg:col-span-8 lg:space-y-7">
              <div className="rounded-2xl border border-border-subtle bg-white p-5 editorial-shadow sm:p-7 lg:p-9">
                <h2 className="text-fluid-panel-h2 font-serif font-semibold text-navy">
                  Specialist Profile &amp; Qualifications
                </h2>
                <p className="text-fluid-lead mt-3 max-w-[66ch] leading-[1.74] text-muted">{doctor.bio}</p>

                {doctor.qualifications?.length ? (
                  <div className="mt-6 rounded-xl border border-border-subtle bg-soft-white p-4 sm:p-5">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-teal-dark">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                      <span>Qualifications</span>
                    </div>
                    <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
                      {doctor.qualifications.map((qual) => (
                        <li
                          key={qual}
                          className="flex items-center gap-2 rounded-lg border border-border-subtle bg-white px-3.5 py-2.5 text-sm font-medium text-navy"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-dark" aria-hidden="true" />
                          <span>{qual}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {doctor.approachQuote && (
                  <div className="mt-6 rounded-xl border-l-4 border-gold bg-soft-white p-5">
                    <Quote className="h-5 w-5 text-gold-deep" aria-hidden="true" />
                    <p className="mt-2 font-serif text-base italic leading-relaxed text-navy sm:text-lg">
                      “{doctor.approachQuote}”
                    </p>
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-border-subtle bg-white p-5 editorial-shadow sm:p-7 lg:p-9">
                <h3 className="text-fluid-panel-h2 font-serif font-semibold text-navy">
                  Clinical Focus Areas
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {doctor.clinicalFocus.map((item) => (
                    <li
                      key={item}
                      className="text-fluid-body flex items-start gap-2.5 rounded-xl border border-border-subtle/70 bg-soft-white p-4 text-ink"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
