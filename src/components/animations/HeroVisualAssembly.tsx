import { Expand } from 'lucide-react';
import type { KeyboardEvent } from 'react';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';

export interface HeroAssemblyLayer {
  id: string;
  src: string;
  alt: string;
  label: string;
  slotClassName: string;
}

interface HeroVisualAssemblyProps {
  onOpenLightbox: (index?: number) => void;
  layers?: HeroAssemblyLayer[];
}

const DEFAULT_SANCTUARY_LAYERS: HeroAssemblyLayer[] = [
  {
    id: 'sanctuary-atrium',
    src: '/images/hero-sanctuary.jpg',
    alt: 'Calm, sunlit atrium at Renatus Cancer Centre',
    label: 'Healing Sanctuary',
    slotClassName: 'renatus-assembly-primary',
  },
  {
    id: 'consultation-suite',
    src: '/images/facility-consultation-suite.jpg',
    alt: 'Private oncology family consultation suite',
    label: 'Private Consultation',
    slotClassName: 'renatus-assembly-secondary',
  },
  {
    id: 'empathetic-care',
    src: '/images/treatment-breast-care.jpg',
    alt: 'Compassionate specialist consultation at Renatus Cancer Centre',
    label: 'Personalised Care',
    slotClassName: 'renatus-assembly-tertiary',
  },
];

/**
 * Static, interactive sanctuary photo showcase for the hero column.
 * Avoids recurring animation replay loops while preserving lightbox inspection.
 */
export function HeroVisualAssembly({
  onOpenLightbox,
  layers = DEFAULT_SANCTUARY_LAYERS,
}: HeroVisualAssemblyProps) {
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpenLightbox(0);
    }
  };

  return (
    <div
      className="renatus-assembly-stage group"
      onClick={() => onOpenLightbox(0)}
      role="button"
      tabIndex={0}
      aria-label="Inspect Renatus Cancer Centre care environments in fullscreen lightbox"
      onKeyDown={handleKeyDown}
    >
      <div className="renatus-assembly-inner">
        {layers.map((layer, index) => (
          <div key={layer.id} className={`renatus-assembly-layer renatus-assembly-layer--static ${layer.slotClassName}`}>
            <ResponsiveImage
              src={layer.src}
              alt={layer.alt}
              priority={index === 0}
              sizes="(min-width: 1024px) 460px, 90vw"
              className="h-full w-full"
              imgClassName="h-full w-full object-cover"
              disableRevealTransition
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/65 via-transparent to-transparent"
            />
            <span className="pointer-events-none absolute bottom-2 left-2 max-w-[calc(100%-16px)] truncate rounded-full border border-white/25 bg-navy/80 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.1em] text-white sm:left-2.5">
              {layer.label}
            </span>
          </div>
        ))}

        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2.5 right-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-navy/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white shadow-lg transition group-hover:bg-teal"
        >
          <Expand className="h-3 w-3 text-gold" aria-hidden="true" />
          <span>Inspect Spaces</span>
        </span>
      </div>
    </div>
  );
}
