import {
  Activity,
  ArrowRight,
  Brain,
  CalendarCheck,
  CheckCircle2,
  Expand,
  HeartHandshake,
  Ribbon,
  Scissors,
  ShieldCheck,
  Sparkles,
  Utensils,
} from 'lucide-react';
import type { CSSProperties, KeyboardEvent, ReactNode, TouchEvent } from 'react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SpotlightCard } from '@/components/animations/SpotlightCard';
import type { LightboxSlide } from '@/components/common/LightboxModal';
import { LightboxModal } from '@/components/common/LightboxModal';
import { ANIMATION_CONFIG } from '@/config/animationConfig';
import { PATHWAY_ACCENTS } from '@/config/designTokens';
import { TREATMENTS } from '@/data/treatments';
import type { TreatmentItem } from '@/types';
import { cn } from '@/utils/cn';

const PATHWAY_ICONS: Record<TreatmentItem['id'], ReactNode> = {
  'medical-oncology': <Activity className="h-4 w-4" />,
  'breast-cancer': <Ribbon className="h-4 w-4" />,
  'breast-surgery': <Scissors className="h-4 w-4" />,
  'cancer-prevention': <ShieldCheck className="h-4 w-4" />,
  nutrition: <Utensils className="h-4 w-4" />,
  'mental-health': <Brain className="h-4 w-4" />,
  physiotherapy: <HeartHandshake className="h-4 w-4" />,
};

interface CarePathwaysExplorerProps {
  onAccentChange?: (accent: string) => void;
}

export function CarePathwaysExplorer({ onAccentChange }: CarePathwaysExplorerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDir, setSlideDir] = useState<'next' | 'prev'>('next');
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  const stageShellRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const totalSlides = TREATMENTS.length;
  const activeTreatment = TREATMENTS[activeIndex] ?? TREATMENTS[0];
  const activeAccent = PATHWAY_ACCENTS[activeTreatment.id] ?? '#167C80';

  useEffect(() => {
    onAccentChange?.(activeAccent);
  }, [activeAccent, onAccentChange]);

  const lightboxSlides = useMemo<LightboxSlide[]>(
    () =>
      TREATMENTS.map((item) => ({
        id: item.id,
        title: item.title,
        category: item.categoryGroup,
        description: item.overview,
        image: item.image,
        imageAlt: item.imageAlt,
        badgeLabel: 'Illustrative Editorial Pathway Visual',
      })),
    [],
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const el = stageShellRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const goToIndex = useCallback(
    (targetIdx: number, explicitDir?: 'next' | 'prev') => {
      const normalized = ((targetIdx % totalSlides) + totalSlides) % totalSlides;
      if (normalized === activeIndex) return;
      const dir = explicitDir ?? (normalized > activeIndex ? 'next' : 'prev');
      setSlideDir(dir);
      setActiveIndex(normalized);
    },
    [activeIndex, totalSlides],
  );

  const goNext = useCallback(() => goToIndex(activeIndex + 1, 'next'), [activeIndex, goToIndex]);
  const goPrev = useCallback(() => goToIndex(activeIndex - 1, 'prev'), [activeIndex, goToIndex]);

  const effectivelyPaused =
    isHovered || !isInView || prefersReducedMotion || lightboxIndex !== null;

  useEffect(() => {
    if (effectivelyPaused) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setSlideDir('next');
        setActiveIndex((prev) => (prev + 1) % totalSlides);
      }
    }, ANIMATION_CONFIG.explorer.slideIntervalMs);
    return () => window.clearInterval(timer);
  }, [effectivelyPaused, totalSlides]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const handleStageKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  return (
    <div style={{ '--pathway-accent': activeAccent } as CSSProperties}>
      {/* Interactive Pathway Tabs with Animated Progress Bar */}
      <div
        className="mt-8 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Interactive Oncology Care Pathways"
      >
        {TREATMENTS.map((item, idx) => {
          const isActive = idx === activeIndex;
          const accent = PATHWAY_ACCENTS[item.id] ?? '#167C80';
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => goToIndex(idx)}
              style={isActive ? ({ '--pathway-accent': accent } as CSSProperties) : undefined}
              className={cn(
                'relative inline-flex items-center gap-2 overflow-hidden rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all duration-300',
                isActive
                  ? 'bg-navy text-white shadow-md ring-1 ring-gold/40'
                  : 'border border-border-subtle bg-white/80 text-ink backdrop-blur-sm hover:-translate-y-0.5 hover:border-teal/40 hover:bg-white',
              )}
            >
              <span className={isActive ? 'text-gold' : 'text-teal'}>
                {PATHWAY_ICONS[item.id]}
              </span>
              <span>{item.title}</span>
              {isActive && !effectivelyPaused && (
                <span
                  key={`pathway-progress-${activeIndex}`}
                  className="renatus-tab-progress"
                  style={{ animationDuration: `${ANIMATION_CONFIG.explorer.slideIntervalMs}ms` }}
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Liquid Glass Interactive 3D Stage */}
      <div
        ref={stageShellRef}
        className="mt-6 outline-none"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onKeyDown={handleStageKeyDown}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Renatus Oncology & Supportive Care Pathways Explorer"
      >
        <div
          className="renatus-glass-stage rounded-3xl p-5 sm:p-8 lg:p-9"
          style={{ '--pathway-accent': activeAccent } as CSSProperties}
        >
          <div key={`sheen-${activeTreatment.id}`} className="renatus-glass-sheen" aria-hidden="true" />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Staggered Clinical Overview & Focus Tiles */}
            <div
              key={`${activeTreatment.id}-${slideDir}`}
              className={cn(
                'lg:col-span-6',
                slideDir === 'next' ? 'renatus-info-slide-next' : 'renatus-info-slide-prev',
              )}
            >
              <div
                className="renatus-motion-stagger inline-flex items-center gap-2 rounded-full border border-teal/25 bg-teal/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-teal"
                style={{ '--stagger': '40ms' } as CSSProperties}
              >
                <Sparkles className="h-3.5 w-3.5 text-gold" />
                <span>{activeTreatment.categoryGroup}</span>
              </div>

              <h3
                className="renatus-motion-stagger mt-3 font-serif text-2xl font-semibold text-navy sm:text-3xl"
                style={{ '--stagger': '90ms' } as CSSProperties}
              >
                {activeTreatment.title}
              </h3>

              <p
                className="renatus-motion-stagger mt-2.5 text-sm leading-relaxed text-muted sm:text-[15px]"
                style={{ '--stagger': '140ms' } as CSSProperties}
              >
                {activeTreatment.overview}
              </p>

              {/* Spotlight Focus Tiles */}
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {activeTreatment.keyFocusAreas.slice(0, 4).map((focus, idx) => (
                  <SpotlightCard
                    key={focus}
                    spotlightColor="rgba(22, 124, 128, 0.14)"
                    className="renatus-motion-stagger rounded-xl border border-border-subtle/80 bg-white/85 p-3.5 shadow-sm"
                    style={{ '--stagger': `${180 + idx * 45}ms` } as CSSProperties}
                  >
                    <div className="flex items-start gap-2 text-xs leading-relaxed text-ink">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" />
                      <span>{focus}</span>
                    </div>
                  </SpotlightCard>
                ))}
              </div>

              {/* Coordinated Roles */}
              <div
                className="renatus-motion-stagger mt-4 flex flex-wrap items-center gap-2"
                style={{ '--stagger': '340ms' } as CSSProperties}
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                  Care Team:
                </span>
                {activeTreatment.careTeamRoles.map((role) => (
                  <span
                    key={role}
                    className="rounded-full border border-navy/15 bg-soft-white px-3 py-1 text-[11px] font-medium text-navy"
                  >
                    {role}
                  </span>
                ))}
              </div>

              {/* CTAs */}
              <div
                className="renatus-motion-stagger mt-6 flex flex-wrap gap-3"
                style={{ '--stagger': '390ms' } as CSSProperties}
              >
                <Link
                  to={activeTreatment.route}
                  className="btn-shimmer inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-white shadow-sm transition hover:bg-teal"
                >
                  <span>Explore {activeTreatment.title}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-gold" />
                </Link>
                <Link
                  to={`/book-appointment?department=${encodeURIComponent(activeTreatment.title)}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-navy/20 bg-white px-4 py-3 text-xs font-medium uppercase tracking-[0.12em] text-navy transition hover:border-teal hover:text-teal"
                >
                  <CalendarCheck className="h-3.5 w-3.5 text-teal" />
                  <span>Plan Consultation</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Interactive 3D Stacked Pathway Deck */}
            <div className="lg:col-span-6">
              <div className="renatus-3d-deck" aria-label="3D Stacked Oncology Pathways Visuals">
                <div className="renatus-3d-stage">
                  {TREATMENTS.map((item, idx) => {
                    const offset = (idx - activeIndex + totalSlides) % totalSlides;
                    const isFront = offset === 0;
                    const cardAccent = PATHWAY_ACCENTS[item.id] ?? '#167C80';

                    return (
                      <div
                        key={item.id}
                        className={cn(
                          'renatus-3d-card',
                          isFront ? 'is-front' : 'is-behind',
                        )}
                        style={
                          {
                            '--layer-offset': offset,
                            '--pathway-accent': cardAccent,
                            zIndex: totalSlides - offset,
                            opacity: isFront ? 1 : Math.max(0.68, 1 - offset * 0.06),
                          } as CSSProperties
                        }
                        onClick={() => {
                          if (isFront) setLightboxIndex(idx);
                          else goToIndex(idx);
                        }}
                        role="button"
                        tabIndex={0}
                        aria-label={
                          isFront
                            ? `Inspect ${item.title} visual in fullscreen lightbox`
                            : `Focus ${item.title} pathway`
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            if (isFront) setLightboxIndex(idx);
                            else goToIndex(idx);
                          }
                        }}
                      >
                        <div className="rounded-2xl border border-white/90 bg-white/85 p-2 shadow-xl backdrop-blur-md">
                          <div className="overflow-hidden rounded-xl bg-navy">
                            <div className="flex items-center justify-between gap-2 bg-navy px-3.5 py-2.5 text-white">
                              <div className="min-w-0">
                                <span className="block truncate text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">
                                  {item.categoryGroup}
                                </span>
                                <span className="block truncate font-serif text-sm font-semibold">
                                  {item.title}
                                </span>
                              </div>
                              {isFront && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setLightboxIndex(idx);
                                  }}
                                  aria-label={`Zoom ${item.title} image`}
                                  className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white transition hover:bg-teal"
                                >
                                  <Expand className="h-3 w-3 text-gold" />
                                  <span className="hidden sm:inline">Inspect</span>
                                </button>
                              )}
                            </div>

                            <div className="group relative aspect-[16/10] w-full overflow-hidden bg-navy/10">
                              <img
                                src={item.image}
                                alt={item.imageAlt}
                                loading={idx === 0 ? 'eager' : 'lazy'}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                draggable={false}
                              />
                              {isFront && (
                                <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-navy/65 via-transparent to-transparent p-3.5 opacity-95 transition-opacity group-hover:opacity-100">
                                  <span className="rounded-full border border-white/25 bg-navy/75 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                                    Click to enlarge visual · Tap behind cards to switch
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <LightboxModal
        slides={lightboxSlides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </div>
  );
}
