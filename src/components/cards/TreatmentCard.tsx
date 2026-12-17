import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { useSpotlightPointer } from '@/hooks/useSpotlight';
import type { TreatmentItem } from '@/types';

interface TreatmentCardProps {
  treatment: TreatmentItem;
}

export function TreatmentCard({ treatment }: TreatmentCardProps) {
  const { onPointerMove } = useSpotlightPointer<HTMLElement>();

  return (
    <article
      onPointerMove={onPointerMove}
      className="renatus-spotlight-card group flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white editorial-shadow transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-teal/40 hover:editorial-shadow-hover"
    >
      <Link to={treatment.route} className="block overflow-hidden bg-soft-neutral">
        <ResponsiveImage
          src={treatment.image}
          alt={treatment.imageAlt}
          sizes="(min-width: 1024px) 340px, (min-width: 640px) 48vw, 95vw"
          aspectClassName="aspect-[16/9]"
          imgClassName={treatment.id === 'breast-cancer' ? 'object-[50%_20%]' : 'object-center'}
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-dark">
            {treatment.categoryGroup}
          </span>
          <h3 className="mt-1.5 font-serif text-lg font-semibold text-navy transition-colors group-hover:text-teal-dark">
            <Link to={treatment.route}>{treatment.title}</Link>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {treatment.shortDescription}
          </p>
        </div>

        <div className="mt-4 border-t border-border-subtle/80 pt-3.5">
          <Link
            to={treatment.route}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy transition-colors group-hover:text-teal-dark"
          >
            <span>Learn More</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
