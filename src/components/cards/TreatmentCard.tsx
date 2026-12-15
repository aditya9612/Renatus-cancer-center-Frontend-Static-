import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SpotlightCard } from '@/components/animations/SpotlightCard';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import type { TreatmentItem } from '@/types';

interface TreatmentCardProps {
  treatment: TreatmentItem;
}

export function TreatmentCard({ treatment }: TreatmentCardProps) {
  return (
    <SpotlightCard
      spotlightColor="rgba(22, 124, 128, 0.12)"
      enableTilt
      maxTilt={2.5}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white editorial-shadow transition-shadow duration-300 hover:editorial-shadow-hover"
    >
      <article className="flex h-full flex-col">
        <Link to={treatment.route} className="block overflow-hidden">
          <ResponsiveImage
            src={treatment.image}
            alt={treatment.imageAlt}
            aspectClassName="aspect-[4/3]"
          />
        </Link>

        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-teal">
              {treatment.categoryGroup}
            </span>
            <h3 className="mt-2 font-serif text-xl font-semibold text-navy transition-colors group-hover:text-teal">
              <Link to={treatment.route}>{treatment.title}</Link>
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">
              {treatment.shortDescription}
            </p>
          </div>

          <div className="mt-6 border-t border-border-subtle/80 pt-4">
            <Link
              to={treatment.route}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy transition-colors group-hover:text-teal"
            >
              <span>Learn More</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </article>
    </SpotlightCard>
  );
}
