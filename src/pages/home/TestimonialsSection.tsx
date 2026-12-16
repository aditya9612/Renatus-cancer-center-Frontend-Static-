import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { KeyboardEvent, TouchEvent } from 'react';
import { useCallback, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import {
  EditorialTestimonialNarrative,
  EditorialTestimonialVisual,
  TestimonialVideoModal,
} from '@/components/cards/TestimonialCard';
import {
  getPublishedTestimonials,
  TESTIMONIALS_SECTION_COPY,
} from '@/data/testimonials';
import type { PatientTestimonialItem } from '@/types';
import { cn } from '@/utils/cn';

export function TestimonialsSection() {
  const testimonials = useMemo(() => getPublishedTestimonials(), []);
  const total = testimonials.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDir, setSlideDir] = useState<'next' | 'prev'>('next');
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [isDraggingTouch, setIsDraggingTouch] = useState(false);
  const [activeVideoItem, setActiveVideoItem] = useState<PatientTestimonialItem | null>(null);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const isHorizontalDrag = useRef(false);

  const safeIndex = total > 0 ? activeIndex % total : 0;
  const activeItem = testimonials[safeIndex] ?? null;

  const goToIndex = useCallback(
    (targetIdx: number, direction?: 'next' | 'prev') => {
      if (total <= 1) return;
      const normalized = ((targetIdx % total) + total) % total;
      setSlideDir(direction ?? (targetIdx < safeIndex ? 'prev' : 'next'));
      setActiveIndex(normalized);
    },
    [total, safeIndex],
  );

  const goNext = useCallback(() => {
    goToIndex(safeIndex + 1, 'next');
  }, [goToIndex, safeIndex]);

  const goPrev = useCallback(() => {
    goToIndex(safeIndex - 1, 'prev');
  }, [goToIndex, safeIndex]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToIndex(total - 1);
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

    if (isHorizontalDrag.current) {
      setDragOffsetX(Math.max(-56, Math.min(56, dx * 0.4)));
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
      className="section-padding relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#0E263E] via-[#0B1F33] to-[#081726] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-3.5 inline-flex items-start gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold sm:text-xs">
                <span className="mt-[0.55em] h-px w-8 shrink-0 bg-gold/75" aria-hidden="true" />
                <span>{TESTIMONIALS_SECTION_COPY.eyebrow}</span>
              </div>

              <h2
                id="patient-testimonials-heading"
                className="font-serif text-[clamp(1.9rem,3.4vw,2.8rem)] font-semibold leading-[1.13] tracking-[-0.015em] text-white"
              >
                {TESTIMONIALS_SECTION_COPY.headingLine1}
                <br />
                {TESTIMONIALS_SECTION_COPY.headingLine2}
              </h2>

              <p className="mt-4 max-w-xl text-[15px] leading-[1.72] text-white/82 sm:text-[17px]">
                {TESTIMONIALS_SECTION_COPY.description}
              </p>
            </div>

            <Link
              to="/patient-stories"
              className="group inline-flex shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold transition hover:text-white"
            >
              <span>Explore Patient Stories</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        <Reveal direction="up" delay={100}>
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Patient Stories and Testimonials"
            onKeyDown={handleKeyDown}
            className="mt-11"
          >
            <p className="sr-only" aria-live="polite">
              Showing story {safeIndex + 1} of {total}: {activeName}
            </p>

            <div
              tabIndex={0}
              aria-label="Active patient story. Use left and right arrow keys to navigate."
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              className={cn(
                'grid touch-pan-y grid-cols-1 items-center gap-8 rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-gold/70 focus-visible:ring-offset-4 focus-visible:ring-offset-[#0B1F33] lg:grid-cols-12 lg:gap-12 xl:gap-16',
                !isDraggingTouch && 'transition-transform duration-200 ease-out',
              )}
              style={
                dragOffsetX !== 0
                  ? { transform: `translate3d(${dragOffsetX}px, 0, 0)` }
                  : undefined
              }
            >
              <div className="relative lg:col-span-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-2 rounded-[26px] border border-gold/15 opacity-70"
                />
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#091A2C] shadow-[0_24px_60px_-20px_rgba(3,10,18,0.85)] sm:rounded-[24px] lg:aspect-[16/12]">
                  <EditorialTestimonialVisual
                    key={activeItem.id}
                    item={activeItem}
                    index={safeIndex}
                    onOpenVideo={setActiveVideoItem}
                  />
                </div>
              </div>

              <div className="lg:col-span-6 lg:pl-2 xl:pl-6">
                <EditorialTestimonialNarrative
                  key={activeItem.id}
                  item={activeItem}
                  index={safeIndex}
                  total={total}
                  slideDir={slideDir}
                  onOpenVideo={setActiveVideoItem}
                />
              </div>
            </div>

            {total > 1 && (
              <div className="mt-8 flex flex-col gap-5 border-t border-white/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                  <div className="flex items-center gap-2" aria-hidden="true">
                    <span className="font-serif text-lg font-semibold tabular-nums text-gold">
                      {String(safeIndex + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm text-white/30">/</span>
                    <span className="font-serif text-base font-medium tabular-nums text-white/70">
                      {String(total).padStart(2, '0')}
                    </span>
                  </div>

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
                          aria-pressed={isActive}
                          aria-label={`View story ${idx + 1} of ${total}: ${labelName}`}
                          onClick={() => goToIndex(idx)}
                          className="flex h-8 items-center justify-center px-1 focus-visible:outline-none"
                        >
                          <span
                            className={cn(
                              'block h-1.5 rounded-full transition-all duration-300',
                              isActive ? 'w-7 bg-gold' : 'w-2 bg-white/30 hover:bg-white/60',
                            )}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <span className="text-[11px] tracking-wide text-white/60 sm:hidden">
                    Swipe to browse
                  </span>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous patient story"
                      className="btn-press flex h-11 w-11 items-center justify-center rounded-full border border-white/22 bg-white/[0.04] text-white hover:border-gold/65 hover:bg-teal/25"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next patient story"
                      className="btn-press flex h-11 w-11 items-center justify-center rounded-full border border-white/22 bg-white/[0.04] text-white hover:border-gold/65 hover:bg-teal/25"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>

      <TestimonialVideoModal
        item={activeVideoItem}
        onClose={() => setActiveVideoItem(null)}
      />
    </section>
  );
}
