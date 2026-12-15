import { Expand } from 'lucide-react';
import type { KeyboardEvent } from 'react';
import { useEffect, useRef, useState } from 'react';
import { ANIMATION_CONFIG } from '@/config/animationConfig';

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
    alt: 'Calm, sunlit atrium sanctuary at Renatus Cancer Centre (illustrative visual)',
    label: 'Healing Sanctuary',
    slotClassName: 'renatus-assembly-primary',
  },
  {
    id: 'consultation-suite',
    src: '/images/facility-consultation-suite.jpg',
    alt: 'Private oncology family consultation suite (illustrative visual)',
    label: 'Private Consultation',
    slotClassName: 'renatus-assembly-secondary',
  },
  {
    id: 'empathetic-care',
    src: '/images/treatment-breast-care.jpg',
    alt: 'Compassionate specialist consultation at Renatus Cancer Centre (illustrative visual)',
    label: 'Personalised Care',
    slotClassName: 'renatus-assembly-tertiary',
  },
];

export function HeroVisualAssembly({
  onOpenLightbox,
  layers = DEFAULT_SANCTUARY_LAYERS,
}: HeroVisualAssemblyProps) {
  const [cycle, setCycle] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const isVisibleRef = useRef(true);
  const isHoveredRef = useRef(false);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    let pollId: number | undefined;

    const timerId = window.setTimeout(() => {
      if (isVisibleRef.current && !document.hidden && !isHoveredRef.current) {
        setCycle((c) => c + 1);
      } else {
        pollId = window.setInterval(() => {
          if (isVisibleRef.current && !document.hidden && !isHoveredRef.current) {
            if (pollId !== undefined) window.clearInterval(pollId);
            setCycle((c) => c + 1);
          }
        }, 1200);
      }
    }, ANIMATION_CONFIG.heroAssembly.replayIntervalMs);

    return () => {
      window.clearTimeout(timerId);
      if (pollId !== undefined) window.clearInterval(pollId);
    };
  }, [cycle]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpenLightbox(0);
    }
  };

  return (
    <div
      ref={stageRef}
      className="renatus-assembly-stage group"
      onClick={() => onOpenLightbox(0)}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      role="button"
      tabIndex={0}
      aria-label="Inspect Renatus Cancer Centre care environments in fullscreen lightbox"
      onKeyDown={handleKeyDown}
    >
      <div key={cycle} className="renatus-assembly-inner">
        <div className="renatus-assembly-glow" aria-hidden="true" />

        {layers.map((layer, index) => (
          <div key={layer.id} className={`renatus-assembly-layer ${layer.slotClassName}`}>
            <img
              src={layer.src}
              alt={layer.alt}
              loading={index === 0 ? 'eager' : 'lazy'}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              draggable={false}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent"
            />
            <span className="pointer-events-none absolute bottom-2 left-2 max-w-[calc(100%-16px)] truncate rounded-full border border-white/25 bg-navy/75 px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.1em] text-white backdrop-blur-sm sm:left-2.5 sm:px-2.5 sm:text-[10px]">
              {layer.label}
            </span>
          </div>
        ))}

        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2.5 right-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-navy/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white opacity-90 shadow-lg backdrop-blur-md transition group-hover:bg-teal"
        >
          <Expand className="h-3 w-3 text-gold" />
          <span>Inspect Spaces</span>
        </span>
      </div>
    </div>
  );
}
