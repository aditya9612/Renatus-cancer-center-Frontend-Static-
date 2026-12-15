import { ArrowUpRight, CalendarCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { SPECIALTY_DIRECTORY_META } from '@/data/specialties';
import type { DoctorProfile } from '@/types';

interface DoctorCardProps {
  doctor: DoctorProfile;
}

export function DoctorCard({ doctor }: DoctorCardProps) {
  const bookingDepartment =
    SPECIALTY_DIRECTORY_META[doctor.specialisation]?.bookingDepartment ?? 'Medical Oncology';

  return (
    <article className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white editorial-shadow transition-all duration-300 hover:border-teal/35 hover:editorial-shadow-hover">
      <div className="relative shrink-0 overflow-hidden">
        <ResponsiveImage
          src={doctor.image}
          alt={doctor.imageAlt}
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 46vw, 94vw"
          aspectClassName="aspect-[3/4]"
          imgClassName="object-top"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-teal">
            {doctor.specialisationLabel ?? doctor.specialisation}
          </span>
          <h3 className="mt-1.5 font-serif text-xl font-semibold text-navy">
            <Link to={`/experts/${doctor.slug}`} className="transition hover:text-teal">
              {doctor.name}
            </Link>
          </h3>
          {doctor.qualifications?.length ? (
            <ul
              className="mt-2 space-y-0.5 text-xs font-medium text-ink/85"
              aria-label="Qualifications"
            >
              {doctor.qualifications.map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <span
                    className="h-1 w-1 shrink-0 rounded-full bg-teal/70"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-1 text-xs font-medium text-ink/80">{doctor.qualification}</p>
          )}
          <p className="mt-2.5 text-xs font-medium text-navy/75">{doctor.experienceLabel}</p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-border-subtle pt-4">
          <Link
            to={`/experts/${doctor.slug}`}
            className="inline-flex items-center justify-center gap-1 rounded-lg border border-navy/15 px-3 py-2.5 text-xs font-medium text-navy transition hover:border-navy hover:bg-soft-white"
          >
            <span>View Profile</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            to={`/book-appointment?department=${encodeURIComponent(
              bookingDepartment,
            )}&doctor=${encodeURIComponent(doctor.name)}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-navy px-3 py-2.5 text-xs font-medium text-white transition hover:bg-teal"
          >
            <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Book</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
