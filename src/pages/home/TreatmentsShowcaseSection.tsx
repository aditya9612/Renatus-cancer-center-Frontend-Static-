import {
  ArrowRight,
  Brain,
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  Ribbon,
  Salad,
  Scissors,
  ShieldCheck,
  Syringe,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { CSSProperties, FocusEvent, KeyboardEvent, PointerEvent, TouchEvent, TransitionEvent } from 'react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { ServiceCard } from '@/components/cards/ServiceCard';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { SectionHeading } from '@/components/common/SectionHeading';
import { HOSPITAL_SERVICES } from '@/data/services';
import { TREATMENTS } from '@/data/treatments';
import { useInView } from '@/hooks/useInView';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { TreatmentItem } from '@/types';
import { cn } from '@/utils/cn';

/** Medical icon per confirmed care pathway — same mapping used in TreatmentCard */
const PATHWAY_ICONS: Record<TreatmentItem['id'], LucideIcon> = {
  'medical-oncology': Syringe,
  'breast-cancer': Ribbon,
  'breast-surgery': Scissors,
  'cancer-prevention': ShieldCheck,
  nutrition: Salad,
  'mental-health': Brain,
  physiotherapy: Dumbbell,
};

/**
 * Curated high-resolution oncology photography mapped to each confirmed pathway
 * for the auto-sliding showcase cards.
 */
const PATHWAY_SHOWCASE_MEDIA: Record<
  TreatmentItem['id'],
  { image: string; imageAlt: string; objectPositionClass: string }
> = {
  'medical-oncology': {
    image: '/images/services/service-onco-nursing.jpg',
    imageAlt:
      'Compassionate oncology nurse checking an infusion pump beside a patient in a bright medical oncology daycare room',
    objectPositionClass: 'object-[50%_20%]',
  },
  'breast-cancer': {
    image: '/images/treatment-breast-care.jpg',
    imageAlt:
      'Breast cancer specialist communicating empathetically with a patient in a private consultation suite',
    objectPositionClass: 'object-[50%_20%]',
  },
  'breast-surgery': {
    image: '/images/services/service-surgical-oncology.jpg',
    imageAlt:
      'Multidisciplinary surgical oncology team operating under bright lamps in a modern sterile theatre',
    objectPositionClass: 'object-[50%_22%]',
  },
  'cancer-prevention': {
    image: '/images/story-awareness-care.jpg',
    imageAlt:
      'Family standing together outdoors representing preventive wellbeing and early-detection awareness',
    objectPositionClass: 'object-[50%_20%]',
  },
  nutrition: {
    image: '/images/services/service-onco-nutrition.jpg',
    imageAlt:
      'Healthy clinical oncology nutrition plate with fresh vegetables, whole grains, and warm herbal tea in a sunlit room',
    objectPositionClass: 'object-center',
  },
  'mental-health': {
    image: '/images/services/service-onco-psychology.jpg',
    imageAlt:
      'Psycho-oncology specialist supporting a patient and family caregiver in a calm counselling suite',
    objectPositionClass: 'object-[50%_20%]',
  },
  physiotherapy: {
    image: '/images/treatment-supportive-rehab.jpg',
    imageAlt:
      'Bright oncology physiotherapy and restorative movement rehabilitation space with natural daylight',
    objectPositionClass: 'object-center',
  },
};

const SLIDE_COPIES = 3;
const AUTO_ADVANCE_MS = 4000;
const TRANSITION_FALLBACK_MS = 900;

function isTargetFocusVisible(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  try {
    return target.matches(':focus-visible');
  } catch {
    return false;
  }
}

type ShowcaseFilter =
  | 'All'
  | 'Medical Oncology & Diagnostics'
  | 'Surgery & Breast Care'
  | 'Supportive Oncology';

const FILTER_OPTIONS: ShowcaseFilter[] = [
  'All',
  'Medical Oncology & Diagnostics',
  'Surgery & Breast Care',
  'Supportive Oncology',
];

function matchesFilter(serviceId: string, filter: ShowcaseFilter): boolean {
  if (filter === 'All') return true;
  if (filter === 'Medical Oncology & Diagnostics') {
    return [
      'chemotherapy-daycare',
      'immunotherapy',
      'targeted-therapy',
      'procedures',
      'onco-nursing',
      'pathology-diagnostics',
    ].includes(serviceId);
  }
  if (filter === 'Surgery & Breast Care') {
    return serviceId === 'surgical-oncology';
  }
  return ['onco-physiotherapy', 'onco-nutrition', 'onco-psychology'].includes(serviceId);
}

/**
 * Treatments & Clinical Services discovery experience:
 * Auto-sliding center-focused image-card carousel for the 7 confirmed treatment pathways
 * paired with filterable clinical services below.
 */
export function TreatmentsShowcaseSection() {
  const [selectedFilter, setSelectedFilter] = useState<ShowcaseFilter>('All');
  const [expandedServiceIds, setExpandedServiceIds] = useState<Record<string, boolean>>({});
  const { ref: servicesRef, inView: servicesInView } = useInView<HTMLDivElement>();

  const totalPathways = TREATMENTS.length;
  const prefersReducedMotion = useReducedMotion();
  const { ref: carouselViewportRef, inView: carouselInView } = useInView<HTMLDivElement>({
    once: false,
    threshold: 0.05,
    rootMargin: '0px',
  });

  const [virtualIndex, setVirtualIndex] = useState<number>(totalPathways);
  const [transitionEnabled, setTransitionEnabled] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isKeyboardFocused, setIsKeyboardFocused] = useState<boolean>(false);
  const [isDocumentHidden, setIsDocumentHidden] = useState<boolean>(false);
  const [isUserInteracting, setIsUserInteracting] = useState<boolean>(false);
  const [dragOffsetPx, setDragOffsetPx] = useState<number>(0);
  const [interactionTick, setInteractionTick] = useState<number>(0);

  const virtualIndexRef = useRef<number>(totalPathways);
  useEffect(() => {
    virtualIndexRef.current = virtualIndex;
  }, [virtualIndex]);
  const lastInputPointerRef = useRef<boolean>(false);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const isHorizontalTouch = useRef<boolean>(false);
  const snapFallbackTimerRef = useRef<number | null>(null);
  const queuedFrameRef = useRef<number | null>(null);

  const activePathwayIndex = ((virtualIndex % totalPathways) + totalPathways) % totalPathways;
  const activeTreatment = TREATMENTS[activePathwayIndex] ?? TREATMENTS[0];

  const carouselSlots = useMemo(
    () =>
      Array.from({ length: SLIDE_COPIES }, (_, copyIndex) =>
        TREATMENTS.map((treatment, pathwayIndex) => ({
          treatment,
          copyIndex,
          pathwayIndex,
          slotIndex: copyIndex * totalPathways + pathwayIndex,
          isCanonical: copyIndex === 1,
        })),
      ).flat(),
    [totalPathways],
  );

  const clearSnapFallback = useCallback(() => {
    if (snapFallbackTimerRef.current !== null) {
      window.clearTimeout(snapFallbackTimerRef.current);
      snapFallbackTimerRef.current = null;
    }
  }, []);

  const clearQueuedFrame = useCallback(() => {
    if (queuedFrameRef.current !== null) {
      window.cancelAnimationFrame(queuedFrameRef.current);
      queuedFrameRef.current = null;
    }
  }, []);

  const normalizeBoundary = useCallback(
    (indexToCheck: number) => {
      clearSnapFallback();
      if (indexToCheck >= totalPathways && indexToCheck < totalPathways * 2) {
        return;
      }
      const normalized =
        totalPathways + (((indexToCheck % totalPathways) + totalPathways) % totalPathways);
      virtualIndexRef.current = normalized;
      setTransitionEnabled(false);
      setVirtualIndex(normalized);
    },
    [clearSnapFallback, totalPathways],
  );

  const scheduleSnapFallback = useCallback(
    (targetSlot: number) => {
      clearSnapFallback();
      if (targetSlot < totalPathways || targetSlot >= totalPathways * 2) {
        snapFallbackTimerRef.current = window.setTimeout(() => {
          normalizeBoundary(virtualIndexRef.current);
        }, TRANSITION_FALLBACK_MS);
      }
    },
    [clearSnapFallback, normalizeBoundary, totalPathways],
  );

  useEffect(() => {
    return () => {
      clearSnapFallback();
      clearQueuedFrame();
    };
  }, [clearQueuedFrame, clearSnapFallback]);

  // Re-enable smooth CSS transitions on the frame after an instant boundary wrap
  useEffect(() => {
    if (transitionEnabled || prefersReducedMotion) return;
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setTransitionEnabled(true);
      });
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
    };
  }, [prefersReducedMotion, transitionEnabled]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const handleVisibilityChange = () => {
      setIsDocumentHidden(document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  const moveByStep = useCallback(
    (step: number, isManual = false) => {
      if (totalPathways <= 1) return;
      if (isManual) {
        setInteractionTick((tick) => tick + 1);
      }
      clearQueuedFrame();

      const currentIdx = virtualIndexRef.current;
      const normalizedCurrent =
        totalPathways + (((currentIdx % totalPathways) + totalPathways) % totalPathways);

      if (prefersReducedMotion) {
        const nextNormalized =
          totalPathways + (((currentIdx + step) % totalPathways) + totalPathways) % totalPathways;
        clearSnapFallback();
        virtualIndexRef.current = nextNormalized;
        setTransitionEnabled(false);
        setVirtualIndex(nextNormalized);
        return;
      }

      const candidateSlot = currentIdx + step;
      // Keep at least 1 outer buffer slide on both ends for 3-up desktop display
      const minSafeSlot = 1;
      const maxSafeSlot = totalPathways * SLIDE_COPIES - 2;

      if (candidateSlot < minSafeSlot || candidateSlot > maxSafeSlot) {
        clearSnapFallback();
        virtualIndexRef.current = normalizedCurrent;
        setTransitionEnabled(false);
        setVirtualIndex(normalizedCurrent);

        const wrappedNextSlot = normalizedCurrent + step;
        queuedFrameRef.current = window.requestAnimationFrame(() => {
          queuedFrameRef.current = window.requestAnimationFrame(() => {
            queuedFrameRef.current = null;
            virtualIndexRef.current = wrappedNextSlot;
            setTransitionEnabled(true);
            setVirtualIndex(wrappedNextSlot);
            scheduleSnapFallback(wrappedNextSlot);
          });
        });
        return;
      }

      virtualIndexRef.current = candidateSlot;
      setTransitionEnabled(true);
      setVirtualIndex(candidateSlot);
      scheduleSnapFallback(candidateSlot);
    },
    [
      clearQueuedFrame,
      clearSnapFallback,
      prefersReducedMotion,
      scheduleSnapFallback,
      totalPathways,
    ],
  );

  const moveByStepRef = useRef(moveByStep);
  useEffect(() => {
    moveByStepRef.current = moveByStep;
  }, [moveByStep]);

  const goNext = useCallback(() => {
    moveByStep(1, true);
  }, [moveByStep]);

  const goPrev = useCallback(() => {
    moveByStep(-1, true);
  }, [moveByStep]);

  const goToLogicalSlide = useCallback(
    (targetIdx: number) => {
      if (totalPathways <= 1) return;
      const currentLogical =
        ((virtualIndexRef.current % totalPathways) + totalPathways) % totalPathways;
      let delta = targetIdx - currentLogical;
      if (delta > totalPathways / 2) delta -= totalPathways;
      if (delta < -totalPathways / 2) delta += totalPathways;
      if (delta === 0) return;
      moveByStep(delta, true);
    },
    [moveByStep, totalPathways],
  );

  const goToSlot = useCallback(
    (targetSlot: number) => {
      if (targetSlot === virtualIndexRef.current) return;
      setInteractionTick((tick) => tick + 1);
      clearQueuedFrame();
      if (prefersReducedMotion) {
        const normalizedTarget =
          totalPathways + (((targetSlot % totalPathways) + totalPathways) % totalPathways);
        clearSnapFallback();
        virtualIndexRef.current = normalizedTarget;
        setTransitionEnabled(false);
        setVirtualIndex(normalizedTarget);
        return;
      }
      virtualIndexRef.current = targetSlot;
      setTransitionEnabled(true);
      setVirtualIndex(targetSlot);
      scheduleSnapFallback(targetSlot);
    },
    [clearQueuedFrame, clearSnapFallback, prefersReducedMotion, scheduleSnapFallback, totalPathways],
  );

  const shouldAutoPlay =
    totalPathways > 1 &&
    carouselInView &&
    !prefersReducedMotion &&
    !isHovered &&
    !isKeyboardFocused &&
    !isDocumentHidden &&
    !isUserInteracting;

  useEffect(() => {
    if (!shouldAutoPlay) return;
    const intervalId = window.setInterval(() => {
      moveByStepRef.current(1, false);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(intervalId);
  }, [interactionTick, shouldAutoPlay]);

  const handleTrackTransitionEnd = (e: TransitionEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget || e.propertyName !== 'transform') return;
    normalizeBoundary(virtualIndexRef.current);
  };

  const handleRegionPointerDownCapture = () => {
    lastInputPointerRef.current = true;
    setIsKeyboardFocused(false);
  };

  const handleRegionKeyDownCapture = () => {
    lastInputPointerRef.current = false;
  };

  const handleRegionPointerEnter = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') {
      setIsHovered(true);
    }
  };

  const handleRegionPointerLeave = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') {
      setIsHovered(false);
    }
  };

  const handleRegionFocus = (e: FocusEvent<HTMLDivElement>) => {
    if (!lastInputPointerRef.current || isTargetFocusVisible(e.target)) {
      setIsKeyboardFocused(true);
    }
  };

  const handleRegionBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setIsKeyboardFocused(false);
    }
  };

  const handleCarouselKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToLogicalSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToLogicalSlide(totalPathways - 1);
    }
  };

  const resetTouchState = () => {
    touchStartX.current = null;
    touchStartY.current = null;
    isHorizontalTouch.current = false;
    setIsUserInteracting(false);
    setDragOffsetPx(0);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (totalPathways <= 1) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    isHorizontalTouch.current = false;
    setIsUserInteracting(true);
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (totalPathways <= 1 || touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.touches[0].clientX - touchStartX.current;
    const dy = e.touches[0].clientY - touchStartY.current;

    if (!isHorizontalTouch.current && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      isHorizontalTouch.current = true;
    }

    if (isHorizontalTouch.current) {
      setDragOffsetPx(Math.max(-96, Math.min(96, dx * 0.65)));
    }
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    const startY = touchStartY.current;
    resetTouchState();

    if (startX === null || startY === null) {
      return;
    }

    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;

    if (totalPathways > 1 && Math.abs(dx) > 38 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const toggleServiceExpanded = (serviceId: string) => {
    setExpandedServiceIds((prev) => ({
      ...prev,
      [serviceId]: !prev[serviceId],
    }));
  };

  const visibleServices = useMemo(
    () => HOSPITAL_SERVICES.filter((service) => matchesFilter(service.id, selectedFilter)),
    [selectedFilter],
  );

  return (
    <section
      id="our-services"
      aria-labelledby="treatments-services-heading"
      className="section-padding scroll-mt-24 border-t border-border-subtle bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              headingId="treatments-services-heading"
              eyebrow="Treatments & Clinical Services"
              title="Integrated Oncology & Supportive Care"
              description="Explore our confirmed treatment pathways alongside the dedicated clinical, daycare, diagnostic, surgical, and rehabilitation services supporting every patient."
            />

            <Link
              to="/treatments"
              className="group inline-flex shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-teal-dark transition hover:text-navy"
            >
              <span>Explore All Care Pathways</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </div>

      {/* 7 Confirmed Treatment Pathways — Auto-Sliding Responsive Healthcare Carousel */}
      <Reveal direction="up" delay={70}>
        <div
          ref={carouselViewportRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Confirmed clinical and supportive care pathways"
          tabIndex={0}
          onKeyDown={handleCarouselKeyDown}
          onKeyDownCapture={handleRegionKeyDownCapture}
          onPointerDownCapture={handleRegionPointerDownCapture}
          onFocus={handleRegionFocus}
          onBlur={handleRegionBlur}
          className="relative mx-auto mt-8 max-w-7xl px-4 outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-4 sm:px-6 lg:px-8"
        >
          <p className="sr-only" aria-live={shouldAutoPlay ? 'off' : 'polite'}>
            Care pathway {activePathwayIndex + 1} of {totalPathways}: {activeTreatment.title}.{' '}
            {activeTreatment.shortDescription}
          </p>

          <div
            onPointerEnter={handleRegionPointerEnter}
            onPointerLeave={handleRegionPointerLeave}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={resetTouchState}
            className={cn(
              'relative -mx-2 touch-pan-y overflow-x-clip px-2 py-5 sm:-mx-3 sm:px-3 sm:py-6',
              '[--lead-slides:0] [--slide-gap:16px] [--slides-per-view:1]',
              'md:[--lead-slides:0] md:[--slide-gap:20px] md:[--slides-per-view:2]',
              'lg:[--lead-slides:1] lg:[--slide-gap:20px] lg:[--slides-per-view:3]',
              'xl:[--lead-slides:1] xl:[--slide-gap:24px] xl:[--slides-per-view:3]',
              '[--slide-w:calc((100%-((var(--slides-per-view)-1)*var(--slide-gap)))/var(--slides-per-view))]',
            )}
          >
            <div
              onTransitionEnd={handleTrackTransitionEnd}
              style={
                {
                  '--active-slide': virtualIndex,
                  '--drag-x': `${dragOffsetPx}px`,
                  gap: 'var(--slide-gap)',
                  transform:
                    'translate3d(calc(-1 * (var(--active-slide) - var(--lead-slides)) * (var(--slide-w) + var(--slide-gap)) + var(--drag-x, 0px)), 0, 0)',
                } as CSSProperties
              }
              className={cn(
                'flex w-full items-stretch will-change-transform',
                transitionEnabled && !isUserInteracting && !prefersReducedMotion
                  ? 'transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
                  : 'transition-none',
              )}
            >
              {carouselSlots.map(({ treatment, copyIndex, pathwayIndex, slotIndex, isCanonical }) => {
                const PathwayIcon = PATHWAY_ICONS[treatment.id];
                const media = PATHWAY_SHOWCASE_MEDIA[treatment.id];
                const isActiveSlot = slotIndex === virtualIndex;
                const cardImage = media?.image ?? treatment.image;
                const cardAlt = media?.imageAlt ?? treatment.imageAlt;
                const objectPosClass = media?.objectPositionClass ?? 'object-center';
                const allowSlideTransition = transitionEnabled && !prefersReducedMotion;

                return (
                  <div
                    key={`${copyIndex}-${treatment.id}`}
                    aria-hidden={!isCanonical || undefined}
                    style={{ width: 'var(--slide-w)' }}
                    className={cn(
                      'relative shrink-0 select-none',
                      allowSlideTransition
                        ? 'transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
                        : 'transition-none',
                      isActiveSlot ? 'z-20 lg:-translate-y-1.5' : 'z-10 cursor-pointer hover:-translate-y-1',
                    )}
                  >
                    <article
                      className={cn(
                        'group relative flex h-[355px] w-full flex-col justify-between overflow-hidden rounded-2xl bg-navy-deep sm:h-[375px] lg:h-[395px]',
                        allowSlideTransition
                          ? 'transition-[box-shadow,border-color,ring-color] duration-500'
                          : 'transition-none',
                        isActiveSlot
                          ? 'border border-gold/55 shadow-[0_22px_48px_-14px_rgba(16,43,70,0.36)] ring-1 ring-white/25'
                          : 'border border-white/15 shadow-[0_14px_32px_-14px_rgba(16,43,70,0.22)] hover:border-teal/55 hover:shadow-[0_20px_40px_-14px_rgba(16,43,70,0.30)]',
                      )}
                    >
                      {!isActiveSlot && (
                        <div
                          aria-hidden="true"
                          onClick={() => goToSlot(slotIndex)}
                          className="absolute inset-0 z-20 cursor-pointer"
                        />
                      )}
                      {/* Full-bleed background healthcare photography */}
                      <div className="absolute inset-0 h-full w-full overflow-hidden">
                        <ResponsiveImage
                          src={cardImage}
                          alt={isCanonical ? cardAlt : ''}
                          priority
                          disableRevealTransition
                          sizes="(min-width: 1280px) 410px, (min-width: 1024px) 320px, (min-width: 768px) 360px, 94vw"
                          aspectClassName="h-full w-full"
                          className="h-full w-full"
                          imgClassName={cn(
                            'pointer-events-none select-none',
                            objectPosClass,
                            allowSlideTransition
                              ? 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]'
                              : 'transition-none',
                          )}
                        />
                      </div>

                      {/* Editorial dark scrim overlay for guaranteed legibility across all cards */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(7,23,38,0.44)_0%,rgba(7,23,38,0.10)_32%,rgba(11,31,51,0.74)_58%,rgba(7,23,38,0.95)_100%)]"
                      />

                      {/* Card Foreground Content */}
                      <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
                        {/* Top Metadata Row */}
                        <div className="flex items-start justify-between gap-2">
                          <span className="inline-flex items-center whitespace-nowrap rounded-full border border-white/25 bg-[#071726]/70 px-2.5 py-1 text-[10.5px] font-semibold uppercase leading-tight tracking-[0.08em] text-white backdrop-blur-md xl:px-3 xl:text-[11px] xl:tracking-[0.13em]">
                            {treatment.categoryGroup}
                          </span>
                          <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/25 bg-[#071726]/70 px-2.5 py-1 backdrop-blur-md">
                            {PathwayIcon && (
                              <PathwayIcon
                                className="h-3.5 w-3.5 text-gold"
                                strokeWidth={1.75}
                                aria-hidden="true"
                              />
                            )}
                            <span className="text-[11px] font-semibold tabular-nums text-white">
                              0{pathwayIndex + 1}
                            </span>
                          </div>
                        </div>

                        {/* Bottom Title, Description & Aligned Know More Button */}
                        <div className="mt-auto flex flex-col">
                          {isCanonical ? (
                            <h3 className="font-serif text-[clamp(1.18rem,1.08rem+0.4vw,1.38rem)] font-semibold leading-[1.2] tracking-[-0.01em] text-white">
                              {treatment.title}
                            </h3>
                          ) : (
                            <p
                              aria-hidden="true"
                              className="font-serif text-[clamp(1.18rem,1.08rem+0.4vw,1.38rem)] font-semibold leading-[1.2] tracking-[-0.01em] text-white"
                            >
                              {treatment.title}
                            </p>
                          )}

                          <p className="mt-2 min-h-[4.25rem] text-[13.5px] leading-[1.58] text-white/92 sm:text-sm lg:min-h-[4.75rem] xl:min-h-[4.25rem]">
                            {treatment.shortDescription}
                          </p>

                          <div className="relative z-30 mt-4 flex items-center">
                            <Link
                              to={treatment.route}
                              tabIndex={isCanonical ? undefined : -1}
                              onFocus={() => {
                                if (isCanonical && !lastInputPointerRef.current) {
                                  goToSlot(slotIndex);
                                }
                              }}
                              aria-label={`Know more about ${treatment.title}`}
                              className={cn(
                                'btn-press group/cta inline-flex min-h-[38px] items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold tracking-[0.06em] text-white backdrop-blur-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold',
                                allowSlideTransition ? 'transition-all duration-200' : 'transition-none',
                                isActiveSlot
                                  ? 'border-white/40 bg-white/18 hover:border-teal hover:bg-teal'
                                  : 'border-white/30 bg-[#071726]/55 hover:border-teal hover:bg-teal',
                              )}
                            >
                              <span>Know More</span>
                              <ArrowRight
                                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/cta:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Carousel Navigation Controls: < [ • • • • • • • ] > */}
          {totalPathways > 1 && (
            <div className="mt-3 flex items-center justify-center gap-3.5 sm:gap-4">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous care pathway"
                className="btn-press flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle/80 bg-soft-neutral/85 text-navy transition-colors duration-200 hover:border-teal/45 hover:bg-navy hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <div
                className="flex items-center gap-0.5 rounded-full border border-border-subtle/80 bg-soft-neutral/85 px-2.5 py-1.5"
                role="group"
                aria-label="Select care pathway slide"
              >
                {TREATMENTS.map((item, idx) => {
                  const isActive = idx === activePathwayIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={isActive}
                      aria-label={`Show ${item.title} (${idx + 1} of ${totalPathways})`}
                      onClick={() => goToLogicalSlide(idx)}
                      className="flex h-7 items-center justify-center px-1.5 focus-visible:rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                    >
                      <span
                        className={cn(
                          'block h-2 rounded-full transition-all duration-300',
                          isActive ? 'w-6 bg-navy' : 'w-2 bg-navy/25 hover:bg-teal/75',
                        )}
                      />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next care pathway"
                className="btn-press flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle/80 bg-soft-neutral/85 text-navy transition-colors duration-200 hover:border-teal/45 hover:bg-navy hover:text-white"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </Reveal>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Service Category Filter Buttons */}
        <div
          className="mt-10 flex flex-wrap items-center justify-between gap-3.5 border-t border-border-subtle pt-7"
          aria-label="Clinical service category filters"
        >
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter clinical services">
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={selectedFilter === option}
                onClick={() => setSelectedFilter(option)}
                className={cn(
                  'btn-press min-h-[40px] rounded-lg px-4 py-2 text-xs font-medium',
                  selectedFilter === option
                    ? 'bg-navy text-white shadow-sm'
                    : 'border border-border-subtle bg-soft-white text-muted hover:border-teal/45 hover:bg-soft-neutral/60 hover:text-navy',
                )}
              >
                {option}
              </button>
            ))}
          </div>
          <p className="text-xs font-medium text-muted" aria-live="polite">
            Showing {visibleServices.length} clinical{' '}
            {visibleServices.length === 1 ? 'service' : 'services'}
          </p>
        </div>

        {/* Clinical & Image-Led Service Showcase */}
        <div
          ref={servicesRef}
          data-direction="up"
          data-visible={servicesInView ? 'true' : 'false'}
          className="renatus-reveal mt-6"
        >
          <div
            key={selectedFilter}
            className="renatus-filter-enter grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6"
          >
            {visibleServices.map((service, index) => {
              const isExpanded = Boolean(expandedServiceIds[service.id]);
              const partnerIndex = index % 2 === 0 ? index + 1 : index - 1;
              const partnerService = visibleServices[partnerIndex];
              const partnerExpanded = partnerService
                ? Boolean(expandedServiceIds[partnerService.id])
                : false;

              return (
                <ServiceCard
                  key={service.id}
                  service={service}
                  isExpanded={isExpanded}
                  onToggleExpand={() => toggleServiceExpanded(service.id)}
                  suppressStretch={partnerExpanded && !isExpanded}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
