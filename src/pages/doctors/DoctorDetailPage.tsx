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
import { Link, useParams } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { TiltFrame } from '@/components/animations/TiltFrame';
import { DemoBadge } from '@/components/common/DemoBadge';
import { PageHero } from '@/components/common/PageHero';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { DEMO_DOCTORS } from '@/data/doctors';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import NotFoundPage from '@/pages/legal/NotFoundPage';

export default function DoctorDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const doctor = DEMO_DOCTORS.find((item) => item.slug === slug);

  useDocumentMeta({
    title: doctor ? `${doctor.name} | Renatus Cancer Centre` : 'Specialist Not Found',
    description: doctor
      ? `${doctor.roleTitle} — ${doctor.qualification}. ${doctor.isDemoProfile ? 'Demonstration specialist profile' : 'Medical specialist'} at Renatus Cancer Centre.`
      : 'Requested specialist profile was not found.',
    canonicalPath: doctor ? `/experts/${doctor.slug}` : '/experts',
  });

  if (!doctor) {
    return <NotFoundPage />;
  }

  const departmentQuery =
    doctor.specialisation === 'Medical Oncologists'
      ? 'Medical Oncology'
      : doctor.specialisation === 'Breast Surgeons'
        ? 'Breast Surgery'
        : doctor.specialisation === 'Psychology'
          ? 'Mental Health'
          : 'Nutrition';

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
        badge={
          doctor.isDemoProfile ? (
            <DemoBadge label="Illustrative Demo Profile" variant="navy" />
          ) : undefined
        }
      />

      <section className="section-padding bg-soft-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Link
              to="/experts"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-teal hover:text-navy"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to All Experts</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal direction="left" className="lg:col-span-4">
              <div className="overflow-hidden rounded-2xl border border-border-subtle bg-white editorial-shadow">
                <TiltFrame maxTilt={2.5} scaleOnHover={1.008}>
                  <ResponsiveImage
                    src={doctor.image}
                    alt={doctor.imageAlt}
                    aspectClassName="aspect-[3/4]"
                    imgClassName="object-top"
                  />
                </TiltFrame>
                <div className="space-y-4 p-6">
                  <div className="flex items-start gap-3 text-xs text-muted">
                    <BriefcaseMedical className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                    <div>
                      <p className="font-semibold text-navy">Specialization</p>
                      <p className="mt-0.5">{displaySpecialisation}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 border-t border-border-subtle pt-4 text-xs text-muted">
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                    <div>
                      <p className="font-semibold text-navy">Professional Designation</p>
                      <p className="mt-0.5">{doctor.roleTitle}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 border-t border-border-subtle pt-4 text-xs text-muted">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                    <div>
                      <p className="font-semibold text-navy">Consultation Availability</p>
                      <p className="mt-0.5">{doctor.consultationDays}</p>
                    </div>
                  </div>
                  {doctor.languages.length > 0 && (
                    <div className="flex items-start gap-3 border-t border-border-subtle pt-4 text-xs text-muted">
                      <Languages className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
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
                    className="btn-shimmer inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy px-4 py-3 text-xs font-medium uppercase tracking-[0.12em] text-white transition hover:bg-teal"
                  >
                    <CalendarCheck className="h-4 w-4 text-gold" />
                    <span>
                      {doctor.isDemoProfile
                        ? 'Request Consultation (Demo)'
                        : 'Request Consultation'}
                    </span>
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="space-y-7 lg:col-span-8">
              <div className="rounded-2xl border border-border-subtle bg-white p-7 editorial-shadow sm:p-9">
                {doctor.isDemoProfile && (
                  <div className="mb-3">
                    <DemoBadge label="Sample Demonstration Biography" />
                  </div>
                )}
                <h2 className="font-serif text-2xl font-semibold text-navy">
                  {doctor.isDemoProfile
                    ? 'Profile & Care Philosophy'
                    : 'Specialist Profile & Qualifications'}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted">{doctor.bio}</p>

                {doctor.qualifications?.length ? (
                  <div className="mt-6 rounded-xl border border-border-subtle bg-soft-white p-5">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-teal">
                      <GraduationCap className="h-4 w-4" />
                      <span>Qualifications</span>
                    </div>
                    <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {doctor.qualifications.map((qual) => (
                        <li
                          key={qual}
                          className="flex items-center gap-2 rounded-lg border border-border-subtle bg-white px-3.5 py-2.5 text-sm font-medium text-navy"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-teal" />
                          <span>{qual}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {doctor.approachQuote && (
                  <div className="mt-6 rounded-xl border-l-4 border-gold bg-soft-white p-5">
                    <Quote className="h-5 w-5 text-gold" />
                    <p className="mt-2 font-serif text-lg italic leading-relaxed text-navy">
                      “{doctor.approachQuote}”
                    </p>
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-border-subtle bg-white p-7 editorial-shadow sm:p-9">
                <h3 className="font-serif text-2xl font-semibold text-navy">
                  Clinical Focus Areas
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {doctor.clinicalFocus.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl bg-soft-white p-4 text-sm text-ink"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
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
