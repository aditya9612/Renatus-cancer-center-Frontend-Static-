import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import type { FocusEvent, KeyboardEvent, TouchEvent } from 'react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import {
  EditorialTestimonialNarrative,
  EditorialTestimonialVisual,
  TestimonialVideoModal,
} from '@/components/cards/TestimonialCard';
import { RENATUS_TOKENS } from '@/config/designTokens';
import {
  getPublishedTestimonials,
  TESTIMONIALS_SECTION_COPY,
} from '@/data/testimonials';
import type { PatientTestimonialItem } from '@/types';
import { cn } from '@/utils/cn';

const AUTOPLAY_INTERVAL_MS = 6000;
const MOTION_EASE = [...RENATUS_TOKENS.motion.easingTuple] as const;

export function TestimonialsSection() {
  const testimonials = useMemo(() => getPublishedTestimonials(), []);
  const total = testimonials.length;
  const framerReducedMotion = Boolean(useReducedMotion());
  const [mediaReducedMotion, setMediaReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );
  const prefersReducedMotion = framerReducedMotion || mediaReducedMotion;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e: MediaQueryListEvent) => setMediaReducedMotion(e.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isAutoplayEnabled, setIsAutoplayEnabled] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isKeyboardFocused, setIsKeyboardFocused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document !== 'undefined' ? !document.hidden : true,
  );
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [isDraggingTouch, setIsDraggingTouch] = useState(false);
  const [activeVideoItem, setActiveVideoItem] = useState<PatientTestimonialItem | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const slideTimerRef = useRef<number | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const elapsedMsRef = useRef(0);
  const cycleStartTimestampRef = useRef<number | null>(null);

  const wasPointerDownRef = useRef(false);
  const pointerResetTimerRef = useRef<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const isHorizontalDrag = useRef(false);

  const safeIndex = total > 0 ? activeIndex % total : 0;
  const activeItem = testimonials[safeIndex] ?? null;

  const canAutoplay =
    total > 1 &&
    isAutoplayEnabled &&
    !prefersReducedMotion &&
    !isHovered &&
    !isKeyboardFocused &&
    isInView &&
    isTabVisible &&
    !isDraggingTouch &&
    activeVideoItem === null;

  const resetProgressTracker = useCallback(() => {
    elapsedMsRef.current = 0;
    cycleStartTimestampRef.current = null;
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = 'scaleX(0)';
    }
  }, []);

  // Observe section/stage visibility in viewport
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setIsInView(true);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.12 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pause autoplay cleanly when browser tab becomes hidden
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabVisible(!document.hidden);
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // Cleanup any pending pointer tracker timer on unmount
  useEffect(() => {
    return () => {
      if (pointerResetTimerRef.current !== null) {
        window.clearTimeout(pointerResetTimerRef.current);
      }
    };
  }, []);

  const goToIndex = useCallback(
    (targetIdx: number, explicitDirection?: 1 | -1) => {
      if (total <= 1) return;
      const normalized = ((targetIdx % total) + total) % total;

      resetProgressTracker();

      if (normalized === safeIndex) return;

      let dir: 1 | -1 = explicitDirection ?? 1;
      if (!explicitDirection) {
        const forwardSteps = (normalized - safeIndex + total) % total;
        const backwardSteps = (safeIndex - normalized + total) % total;
        dir = forwardSteps <= backwardSteps ? 1 : -1;
      }

      setDirection(dir);
      setActiveIndex(normalized);
    },
    [resetProgressTracker, safeIndex, total],
  );

  const goNext = useCallback(() => {
    goToIndex(safeIndex + 1, 1);
  }, [goToIndex, safeIndex]);

  const goPrev = useCallback(() => {
    goToIndex(safeIndex - 1, -1);
  }, [goToIndex, safeIndex]);

  // Single reliable autoplay controller synchronized with progress indicator
  useEffect(() => {
    if (slideTimerRef.current !== null) {
      window.clearTimeout(slideTimerRef.current);
      slideTimerRef.current = null;
    }
    if (rafIdRef.current !== null) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }

    const renderProgress = (ratio: number) => {
      const clamped = Math.max(0, Math.min(1, ratio));
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${clamped})`;
      }
    };

    if (!canAutoplay) {
      cycleStartTimestampRef.current = null;
      renderProgress(elapsedMsRef.current / AUTOPLAY_INTERVAL_MS);
      return;
    }

    const remainingMs = Math.max(0, AUTOPLAY_INTERVAL_MS - elapsedMsRef.current);
    cycleStartTimestampRef.current = performance.now();

    const tickProgress = (now: number) => {
      if (cycleStartTimestampRef.current === null) return;
      const currentElapsed = elapsedMsRef.current + (now - cycleStartTimestampRef.current);
      renderProgress(currentElapsed / AUTOPLAY_INTERVAL_MS);
      if (currentElapsed < AUTOPLAY_INTERVAL_MS) {
        rafIdRef.current = window.requestAnimationFrame(tickProgress);
      }
    };

    rafIdRef.current = window.requestAnimationFrame(tickProgress);

    slideTimerRef.current = window.setTimeout(() => {
      elapsedMsRef.current = 0;
      cycleStartTimestampRef.current = null;
      renderProgress(0);
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % total);
    }, remainingMs);

    return () => {
      if (slideTimerRef.current !== null) {
        window.clearTimeout(slideTimerRef.current);
        slideTimerRef.current = null;
      }
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      if (cycleStartTimestampRef.current !== null) {
        const delta = performance.now() - cycleStartTimestampRef.current;
        elapsedMsRef.current = Math.min(AUTOPLAY_INTERVAL_MS, elapsedMsRef.current + delta);
        cycleStartTimestampRef.current = null;
      }
    };
  }, [canAutoplay, safeIndex, total]);

  const handlePointerDownCapture = () => {
    wasPointerDownRef.current = true;
    if (pointerResetTimerRef.current !== null) {
      window.clearTimeout(pointerResetTimerRef.current);
    }
    pointerResetTimerRef.current = window.setTimeout(() => {
      wasPointerDownRef.current = false;
      pointerResetTimerRef.current = null;
    }, 150);
  };

  const handleFocusCapture = (e: FocusEvent<HTMLDivElement>) => {
    // Pause only on keyboard focus navigation, never trap pointer button clicks
    const target = e.target as HTMLElement | null;
    const isFocusVisible = Boolean(target?.matches?.(':focus-visible'));
    if (!wasPointerDownRef.current || isFocusVisible) {
      setIsKeyboardFocused(true);
    }
  };

  const handleBlurCapture = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setIsKeyboardFocused(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToIndex(0, -1);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToIndex(total - 1, 1);
    }
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (total <= 1) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    isHorizontalDrag.current = false;
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (total <= 1 || touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.touches[0].clientX - touchStartX.current;
    const dy = e.touches[0].clientY - touchStartY.current;

    if (!isHorizontalDrag.current && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      isHorizontalDrag.current = true;
      setIsDraggingTouch(true);
    }

    if (isHorizontalDrag.current && !prefersReducedMotion) {
      const clamped = Math.max(-56, Math.min(56, dx * 0.4));
      setDragOffsetX(clamped);
    }
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) {
      setDragOffsetX(0);
      setIsDraggingTouch(false);
      return;
    }

    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;

    touchStartX.current = null;
    touchStartY.current = null;
    isHorizontalDrag.current = false;
    setIsDraggingTouch(false);
    setDragOffsetX(0);

    if (total > 1 && Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  if (!activeItem) {
    return null;
  }

  const activeName = activeItem.isAnonymous
    ? activeItem.anonymousLabel ?? 'Anonymous Patient'
    : activeItem.patientName ?? 'Patient';

  return (
    <section
      id="patient-testimonials"
      aria-labelledby="patient-testimonials-heading"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-[#0E263E] via-[#0B1F33] to-[#081726] py-14 text-white sm:py-16 lg:py-20"
    >
      {/* Subtle Ambient Architectural Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-36 top-10 h-[440px] w-[440px] rounded-full bg-teal/16 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-8 h-[400px] w-[400px] rounded-full bg-gold/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal direction="left" className="max-w-2xl">
            <div className="mb-3.5 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold sm:text-xs">
              <span className="h-px w-8 bg-gold/75" aria-hidden="true" />
              <span>{TESTIMONIALS_SECTION_COPY.eyebrow}</span>
            </div>

            <h2
              id="patient-testimonials-heading"
              className="font-serif text-3xl font-semibold leading-[1.15] tracking-[-0.015em] text-white sm:text-4xl lg:text-[44px] xl:text-[48px]"
            >
              {TESTIMONIALS_SECTION_COPY.headingLine1}
              <br />
              {TESTIMONIALS_SECTION_COPY.headingLine2}
            </h2>

            <p className="mt-4 max-w-xl text-[15px] leading-[1.7] text-white/75 sm:text-[17px]">
              {TESTIMONIALS_SECTION_COPY.description}
            </p>
          </Reveal>

          <Reveal direction="right" delay={0.08} className="shrink-0">
            <Link
              to="/patient-stories"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold transition hover:text-white"
            >
              <span>Explore Patient Stories</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        {/* Interactive Editorial Storytelling Carousel */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Patient Stories and Testimonials"
          data-autoplay-active={canAutoplay ? 'true' : 'false'}
          onPointerDownCapture={handlePointerDownCapture}
          onFocusCapture={handleFocusCapture}
          onBlurCapture={handleBlurCapture}
          onKeyDown={handleKeyDown}
          className="mt-8 sm:mt-10 lg:mt-10"
        >
          {/* Screen Reader Announcement */}
          <p className="sr-only" aria-live="polite">
            Showing story {safeIndex + 1} of {total}: {activeName}
          </p>

          {/* Two-Column Editorial Stage (Hover & Touch Swipe Area) */}
          <div
            ref={stageRef}
            tabIndex={0}
            aria-label="Active patient story stage. Use left and right arrow keys to navigate."
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className={cn(
              'renatus-editorial-stage grid touch-pan-y grid-cols-1 items-center gap-8 rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-gold/70 focus-visible:ring-offset-4 focus-visible:ring-offset-[#0B1F33] lg:grid-cols-12 lg:gap-12 xl:gap-16',
              !isDraggingTouch && 'transition-transform duration-200 ease-out',
            )}
            style={
              dragOffsetX !== 0
                ? { transform: `translate3d(${dragOffsetX}px, 0, 0)` }
                : undefined
            }
          >
            {/* Left Side: Large Editorial Portrait or Story Photograph */}
            <div className="relative lg:col-span-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rounded-[26px] border border-gold/15 opacity-70 sm:-inset-2.5"
              />
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#091A2C] shadow-[0_32px_70px_-22px_rgba(3,10,18,0.85)] sm:aspect-[4/3] sm:rounded-[24px] lg:aspect-[16/12]">
                <AnimatePresence initial={false} mode="sync" custom={direction}>
                  <EditorialTestimonialVisual
                    key={activeItem.id}
                    item={activeItem}
                    index={safeIndex}
                    direction={direction}
                    onOpenVideo={setActiveVideoItem}
                  />
                </AnimatePresence>
              </div>
            </div>

            {/* Right Side: Spacious Editorial Testimonial Typography */}
            <div className="lg:col-span-6 lg:pl-2 xl:pl-6">
              <div className="grid min-h-[280px] grid-cols-1 items-center sm:min-h-[310px] lg:min-h-[340px]">
                <AnimatePresence initial={false} mode="sync" custom={direction}>
                  <EditorialTestimonialNarrative
                    key={activeItem.id}
                    item={activeItem}
                    index={safeIndex}
                    total={total}
                    direction={direction}
                    onOpenVideo={setActiveVideoItem}
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Premium Editorial Navigation & Real-Time Progress Bar */}
          <div className="mt-8 flex flex-col gap-5 border-t border-white/10 pt-5 sm:mt-9 sm:flex-row sm:items-center sm:justify-between">
            {/* Left Cluster: Numeric Counter + Real-Time Progress Indicator + Slide Dots */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              {/* Slide Counter e.g. 01 / 02 */}
              <div className="flex items-center gap-2" aria-hidden="true">
                <div className="relative h-6 w-7 overflow-hidden text-center">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={safeIndex}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { y: direction >= 0 ? 16 : -16, opacity: 0 }
                      }
                      animate={{ y: 0, opacity: 1 }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { y: direction >= 0 ? -16 : 16, opacity: 0 }
                      }
                      transition={{ duration: 0.34, ease: MOTION_EASE }}
                      className="block font-serif text-lg font-semibold leading-6 tabular-nums text-gold"
                    >
                      {String(safeIndex + 1).padStart(2, '0')}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span className="text-sm text-white/30">/</span>
                <span className="font-serif text-base font-medium tabular-nums text-white/65">
                  {String(total).padStart(2, '0')}
                </span>
              </div>

              {/* Animated Progress Track synchronized with 6000ms timer */}
              {total > 1 && !prefersReducedMotion && (
                <div
                  aria-hidden="true"
                  className="relative h-[2.5px] w-28 overflow-hidden rounded-full bg-white/15 sm:w-44 md:w-52"
                >
                  <div
                    ref={progressBarRef}
                    className="h-full w-full origin-left rounded-full bg-gradient-to-r from-teal via-gold to-[#E5C98E] will-change-transform"
                    style={{ transform: 'scaleX(0)' }}
                  />
                </div>
              )}

              {/* Direct Slide Indicators */}
              {total > 1 && (
                <div
                  className="flex items-center gap-1.5"
                  role="group"
                  aria-label="Patient story slide selection"
                >
                  {testimonials.map((item, idx) => {
                    const isActive = idx === safeIndex;
                    const labelName = item.isAnonymous
                      ? item.anonymousLabel ?? 'Anonymous Patient'
                      : item.patientName ?? `Story ${idx + 1}`;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-current={isActive ? 'true' : undefined}
                        aria-label={`View story ${idx + 1} of ${total}: ${labelName}`}
                        onClick={() => goToIndex(idx)}
                        className="flex h-8 items-center justify-center px-1 focus-visible:outline-none"
                      >
                        <span
                          className={cn(
                            'block h-1.5 rounded-full transition-all duration-300',
                            isActive
                              ? 'w-7 bg-gold'
                              : 'w-2 bg-white/25 hover:bg-white/55',
                          )}
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right Cluster: Play/Pause + Previous + Next Controls */}
            {total > 1 && (
              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <span className="text-[11px] tracking-wide text-white/50 sm:hidden">
                  Swipe to browse
                </span>

                <div className="flex items-center gap-2.5">
                  {!prefersReducedMotion && (
                    <button
                      type="button"
                      onClick={() => setIsAutoplayEnabled((prev) => !prev)}
                      aria-pressed={!isAutoplayEnabled}
                      aria-label={
                        isAutoplayEnabled
                          ? 'Pause patient stories slideshow'
                          : 'Play patient stories slideshow'
                      }
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-white/18 bg-white/[0.04] px-4 text-xs font-medium tracking-wide text-white/90 transition hover:border-gold/55 hover:bg-white/[0.09] hover:text-white"
                    >
                      {isAutoplayEnabled ? (
                        <>
                          <Pause className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                          <span>Play</span>
                        </>
                      )}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous patient story"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-white transition hover:border-gold/65 hover:bg-teal/25"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next patient story"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-white transition hover:border-gold/65 hover:bg-teal/25"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Optional Consented Video Story Modal */}
      <TestimonialVideoModal
        item={activeVideoItem}
        onClose={() => setActiveVideoItem(null)}
      />
    </section>
  );
}
