import { Expand } from 'lucide-react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { useCallback, useRef } from 'react';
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
 * Architectural sanctuary photo showcase for the hero right column.
 * Features a staggered single-run 3D depth entrance and subtle desktop pointer tilt
 * with zero continuous animation loops.
 */
export function HeroVisualAssembly({
  onOpenLightbox,
  layers = DEFAULT_SANCTUARY_LAYERS,
}: HeroVisualAssemblyProps) {
  const innerRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpenLightbox(0);
    }
  };

  const handlePointerMove = useCallback((e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || typeof window === 'undefined') return;
    if (
      typeof window.matchMedia === 'function' &&
      (!window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    ) {
      return;
    }
    const el = innerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const py = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    el.style.setProperty('--tilt-rx', `${(-py * 2.6).toFixed(2)}deg`);
    el.style.setProperty('--tilt-ry', `${(px * 2.6).toFixed(2)}deg`);
  }, []);

  const handlePointerLeave = useCallback(() => {
    const el = innerRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-rx', '0deg');
    el.style.setProperty('--tilt-ry', '0deg');
  }, []);

  return (
    <div
      className="renatus-assembly-stage renatus-hero-visual-enter group"
      onClick={() => onOpenLightbox(0)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      role="button"
      tabIndex={0}
      aria-label="Inspect Renatus Cancer Centre care environments in fullscreen lightbox"
      onKeyDown={handleKeyDown}
    >
      <div ref={innerRef} className="renatus-assembly-inner">
        <div className="renatus-assembly-ambient-glow" aria-hidden="true" />
        {layers.map((layer, index) => (
          <div key={layer.id} className={`renatus-assembly-layer ${layer.slotClassName}`}>
            <ResponsiveImage
              src={layer.src}
              alt={layer.alt}
              priority={index === 0}
              sizes="(min-width: 1024px) 460px, 90vw"
              className="h-full w-full"
              imgClassName={
                index === 2
                  ? 'h-full w-full object-cover object-[50%_20%]'
                  : 'h-full w-full object-cover'
              }
              disableRevealTransition
            />
            <div
              aria-hidden="true"
              className={
                index === 1
                  ? 'pointer-events-none absolute inset-0 bg-gradient-to-b from-navy-deep/75 via-transparent to-navy-deep/35'
                  : 'pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/10 to-transparent'
              }
            />
            <span
              className={
                index === 1
                  ? 'pointer-events-none absolute left-2.5 top-2.5 max-w-[calc(100%-20px)] rounded-md border border-white/20 bg-navy-deep/80 px-2 py-0.5 text-[9.5px] font-medium uppercase tracking-[0.1em] text-white/95 backdrop-blur-xs'
                  : 'pointer-events-none absolute bottom-2.5 left-2.5 max-w-[calc(100%-16px)] rounded-md border border-white/20 bg-navy-deep/80 px-2 py-0.5 text-[9.5px] font-medium uppercase tracking-[0.1em] text-white/95 backdrop-blur-xs'
              }
            >
              {layer.label}
            </span>
          </div>
        ))}

        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-2 z-10 inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-navy-deep/90 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-white shadow-lg transition-colors duration-200 group-hover:border-gold/60 group-hover:bg-teal sm:bottom-2.5 sm:right-3 sm:px-3 sm:py-1.5 sm:text-[10px] sm:tracking-[0.12em]"
        >
          <Expand className="h-3 w-3 shrink-0 text-gold" aria-hidden="true" />
          <span>Inspect Spaces</span>
        </span>
      </div>
    </div>
  );
}
