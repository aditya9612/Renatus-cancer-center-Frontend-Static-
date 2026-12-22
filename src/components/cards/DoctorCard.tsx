import { ArrowUpRight, CalendarCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { SPECIALTY_DIRECTORY_META } from '@/data/specialties';
import { useSpotlightPointer } from '@/hooks/useSpotlight';
import type { DoctorProfile } from '@/types';

interface DoctorCardProps {
  doctor: DoctorProfile;
}

export function DoctorCard({ doctor }: DoctorCardProps) {
  const { onPointerMove } = useSpotlightPointer<HTMLElement>();
  const bookingDepartment =
    SPECIALTY_DIRECTORY_META[doctor.specialisation]?.bookingDepartment ?? 'Medical Oncology';

  return (
    <article
      onPointerMove={onPointerMove}
      className="renatus-spotlight-card group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white editorial-shadow transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-teal/40 hover:editorial-shadow-hover"
    >
      <div className="relative shrink-0 bg-soft-neutral px-[6%] pt-[6%]">
        <ResponsiveImage
          src={doctor.image}
          alt={doctor.imageAlt}
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, 94vw"
          aspectClassName="aspect-[4/4] rounded-xl"
          imgClassName={doctor.focalPointClass ?? 'object-[50%_12%]'}
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-dark">
            {doctor.specialisationLabel ?? doctor.specialisation}
          </span>
          <h3 className="mt-1.5 font-serif text-[clamp(1.15rem,1.05rem+0.35vw,1.3rem)] font-semibold leading-snug text-navy">
            <Link to={`/experts/${doctor.slug}`} className="transition-colors hover:text-teal-dark">
              {doctor.name}
            </Link>
          </h3>
          {doctor.qualifications?.length ? (
            <ul
              className="mt-2 space-y-1 text-[13px] font-medium leading-snug text-ink/90"
              aria-label="Qualifications"
            >
              {doctor.qualifications.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    className="mt-[0.45em] h-1 w-1 shrink-0 rounded-full bg-teal"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-1.5 text-[13px] font-medium leading-snug text-ink/85">{doctor.qualification}</p>
          )}
          <p className="mt-2 text-[13px] font-medium text-muted">{doctor.experienceLabel}</p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-2 border-t border-border-subtle pt-3.5 min-[360px]:grid-cols-2">
          <Link
            to={`/experts/${doctor.slug}`}
            className="btn-press inline-flex min-h-[42px] items-center justify-center gap-1 rounded-lg border border-border-subtle bg-soft-white px-3 py-2 text-xs font-medium text-navy hover:border-navy hover:bg-white"
          >
            <span>View Profile</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </Link>
          <Link
            to={`/book-appointment?department=${encodeURIComponent(
              bookingDepartment,
            )}&doctor=${encodeURIComponent(doctor.name)}`}
            className="btn-press inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-navy px-3 py-2 text-xs font-medium text-white hover:bg-teal"
          >
            <CalendarCheck className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
            <span>Book</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
