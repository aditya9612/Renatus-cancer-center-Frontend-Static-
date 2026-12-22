import { ArrowRight, CalendarCheck, Phone, Stethoscope } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HOSPITAL_INFO } from '@/data/hospital';
import { SPECIALTY_DIRECTORY_META } from '@/data/specialties';
import { useSpotlightPointer } from '@/hooks/useSpotlight';
import type { DoctorSpecialty } from '@/types';

interface DepartmentCareCardProps {
  specialty: DoctorSpecialty;
}

/**
 * Displays honest, department-level clinical information and consultation routing
 * for verified specialties whose individual physician profiles are awaiting hospital release.
 */
export function DepartmentCareCard({ specialty }: DepartmentCareCardProps) {
  const meta = SPECIALTY_DIRECTORY_META[specialty];
  const { onPointerMove } = useSpotlightPointer<HTMLElement>();

  return (
    <article
      onPointerMove={onPointerMove}
      className="renatus-spotlight-card flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border-subtle bg-white p-5 editorial-shadow transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-teal/35 hover:editorial-shadow-hover sm:p-6"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-dark">
            <Stethoscope className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{meta.departmentName}</span>
          </span>
          {meta.badge && (
            <span className="shrink-0 rounded-md border border-border-subtle bg-soft-neutral/60 px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-wider text-navy">
              {meta.badge}
            </span>
          )}
        </div>

        <h3 className="mt-3 font-serif text-[clamp(1.15rem,1.05rem+0.35vw,1.3rem)] font-semibold leading-snug text-navy">{meta.label}</h3>
        <p className="text-fluid-body mt-2 leading-relaxed text-muted">{meta.description}</p>

        <div className="mt-4 rounded-xl border border-border-subtle bg-soft-white p-3.5 text-[13px] leading-relaxed text-ink">
          Individual specialist profiles for this department are coordinated through our reception
          desk. Call{' '}
          <a href={HOSPITAL_INFO.phoneHref} className="font-semibold text-teal-dark underline">
            {HOSPITAL_INFO.phoneDisplay}
          </a>{' '}
          or request a department consultation online.
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-border-subtle pt-4 min-[360px]:grid-cols-2">
        <Link
          to={meta.treatmentRoute}
          className="btn-press inline-flex min-h-[42px] items-center justify-center gap-1 rounded-lg border border-border-subtle bg-soft-white px-3 py-2 text-xs font-medium text-navy hover:border-navy hover:bg-white"
        >
          <span>Care Pathway</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </Link>
        <Link
          to={`/book-appointment?department=${encodeURIComponent(meta.bookingDepartment)}`}
          className="btn-press inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-navy px-3 py-2 text-xs font-medium text-white hover:bg-teal"
        >
          <CalendarCheck className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
          <span>Book</span>
        </Link>
      </div>
    </article>
  );
}

export function DepartmentReceptionHelpBanner({ specialty }: { specialty?: DoctorSpecialty }) {
  const label = specialty ? SPECIALTY_DIRECTORY_META[specialty].label : 'our medical specialties';

  return (
    <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-border-subtle bg-white p-6 editorial-shadow sm:flex-row sm:items-center">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-dark">
          Specialist Coordination
        </p>
        <p className="mt-1 text-sm text-ink">
          Need assistance choosing a specialist or confirming consultation timings for {label}?
        </p>
      </div>
      <a
        href={HOSPITAL_INFO.phoneHref}
        className="btn-press inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-lg border border-border-subtle bg-soft-white px-4 py-2.5 text-xs font-semibold text-navy hover:border-teal hover:text-teal-dark"
      >
        <Phone className="h-3.5 w-3.5 text-teal-dark" aria-hidden="true" />
        <span>Call {HOSPITAL_INFO.phoneDisplay}</span>
      </a>
    </div>
  );
}
