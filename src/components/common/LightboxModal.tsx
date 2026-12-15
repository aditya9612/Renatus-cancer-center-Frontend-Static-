import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ImageOff, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { TouchEvent } from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { DemoBadge } from '@/components/common/DemoBadge';
import { cn } from '@/utils/cn';

export interface LightboxSlide {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  webpSrc?: string;
  avifSrc?: string;
  imageAlt: string;
  width?: number;
  height?: number;
  badgeLabel?: string;
  hideBadge?: boolean;
}

interface LightboxModalProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (idx: number) => void;
  fit?: 'cover' | 'contain';
  showThumbnails?: boolean;
}

export function LightboxModal({
  slides,
  activeIndex,
  onClose,
  onSelectIndex,
  fit = 'cover',
  showThumbnails = false,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && slides[activeIndex] !== undefined;
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [zoomed, setZoomed] = useState(false);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [trackedIndex, setTrackedIndex] = useState<number | null>(activeIndex);
  const [dragOffsetX, setDragOffsetX] = useState(0);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const isHorizontalSwipe = useRef(false);

  if (activeIndex !== trackedIndex) {
    if (trackedIndex !== null && activeIndex !== null && activeIndex !== trackedIndex) {
      setDirection(activeIndex > trackedIndex ? 1 : -1);
    }
    setTrackedIndex(activeIndex);
    if (zoomed) setZoomed(false);
    if (dragOffsetX !== 0) setDragOffsetX(0);
  }

  const goNext = useCallback(() => {
    if (activeIndex === null || slides.length <= 1) return;
    setDirection(1);
    onSelectIndex((activeIndex + 1) % slides.length);
  }, [activeIndex, slides.length, onSelectIndex]);

  const goPrev = useCallback(() => {
    if (activeIndex === null || slides.length <= 1) return;
    setDirection(-1);
    onSelectIndex((activeIndex - 1 + slides.length) % slides.length);
  }, [activeIndex, slides.length, onSelectIndex]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight' && slides.length > 1) {
        goNext();
      }
      if (event.key === 'ArrowLeft' && slides.length > 1) {
        goPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, slides.length, onClose, goNext, goPrev]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (slides.length <= 1 || zoomed) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    isHorizontalSwipe.current = false;
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (
      slides.length <= 1 ||
      zoomed ||
      touchStartX.current === null ||
      touchStartY.current === null
    ) {
      return;
    }
    const dx = e.touches[0].clientX - touchStartX.current;
    const dy = e.touches[0].clientY - touchStartY.current;

    if (!isHorizontalSwipe.current && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.1) {
      isHorizontalSwipe.current = true;
    }

    if (isHorizontalSwipe.current && !prefersReducedMotion) {
      setDragOffsetX(Math.max(-64, Math.min(64, dx * 0.45)));
    }
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) {
      setDragOffsetX(0);
      return;
    }

    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;

    touchStartX.current = null;
    touchStartY.current = null;
    isHorizontalSwipe.current = false;
    setDragOffsetX(0);

    if (slides.length > 1 && !zoomed && Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  if (!isOpen || activeIndex === null) return null;
  const current = slides[activeIndex];
  const isImageFailed = Boolean(failedImages[current.id]);
  const isContainMode = fit === 'contain';

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={current.title}
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={prefersReducedMotion ? undefined : { opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/92 p-3 backdrop-blur-md sm:p-6 lg:p-8"
        onClick={onClose}
      >
        <motion.div
          initial={prefersReducedMotion ? false : { scale: 0.96, opacity: 0, y: 12 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { scale: 0.96, opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl"
        >
          <div className="absolute right-3 top-3 z-20 flex items-center gap-2 sm:right-4 sm:top-4">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? 'Reset image zoom' : 'Zoom in image'}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-navy/85 text-white shadow-sm backdrop-blur-sm transition hover:bg-teal"
            >
              {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery lightbox"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-navy/85 text-white shadow-sm backdrop-blur-sm transition hover:bg-navy"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className={cn(
              'relative w-full touch-pan-y select-none',
              isContainMode
                ? 'flex h-[50dvh] max-h-[620px] min-h-[260px] items-center justify-center bg-[#0B1928] sm:h-[60dvh]'
                : 'aspect-[16/10] bg-navy/10',
              zoomed ? 'overflow-auto' : 'overflow-hidden',
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * 26 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: -direction * 26 }
                }
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                style={
                  dragOffsetX !== 0
                    ? { transform: `translate3d(${dragOffsetX}px, 0, 0)` }
                    : undefined
                }
                className={cn(
                  'flex h-full w-full items-center justify-center',
                  isContainMode && 'p-2 sm:p-4',
                )}
              >
                {isImageFailed ? (
                  <div
                    role="img"
                    aria-label={current.imageAlt}
                    className="flex h-full w-full flex-col items-center justify-center gap-3 bg-soft-white/95 p-8 text-center text-sm text-muted"
                  >
                    <ImageOff className="h-7 w-7 text-teal" aria-hidden="true" />
                    <p className="max-w-md">{current.imageAlt}</p>
                  </div>
                ) : (
                  <picture
                    className={cn(
                      'flex h-full w-full items-center justify-center',
                      zoomed && 'min-h-full',
                    )}
                  >
                    {current.avifSrc && <source srcSet={current.avifSrc} type="image/avif" />}
                    {current.webpSrc && <source srcSet={current.webpSrc} type="image/webp" />}
                    <img
                      src={current.image}
                      alt={current.imageAlt}
                      width={current.width}
                      height={current.height}
                      draggable={false}
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [current.id]: true }))
                      }
                      onClick={() => setZoomed((z) => !z)}
                      className={cn(
                        'transition-transform duration-300',
                        isContainMode
                          ? 'max-h-full max-w-full object-contain'
                          : 'h-full w-full object-cover',
                        zoomed ? 'scale-125 cursor-zoom-out' : 'scale-100 cursor-zoom-in',
                      )}
                    />
                  </picture>
                )}
              </motion.div>
            </AnimatePresence>

            {slides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous photograph"
                  className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow-md transition hover:bg-white sm:h-11 sm:w-11"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next photograph"
                  className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow-md transition hover:bg-white sm:h-11 sm:w-11"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          <div className="flex flex-col gap-4 overflow-y-auto bg-white p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <div className="mb-1.5 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
                    {current.category}
                  </span>
                  {!current.hideBadge && (
                    <DemoBadge label={current.badgeLabel ?? 'Illustrative Visual Placeholder'} />
                  )}
                </div>
                <h3 className="font-serif text-lg font-semibold text-navy sm:text-xl">
                  {current.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                  {current.description}
                </p>
              </div>
              {slides.length > 1 && (
                <div className="flex shrink-0 items-center gap-3 self-start sm:self-center">
                  <span className="text-[11px] text-muted sm:hidden">Swipe to navigate</span>
                  <span className="rounded-full bg-soft-white px-3 py-1 text-xs font-semibold tabular-nums text-navy">
                    {activeIndex + 1} / {slides.length}
                  </span>
                </div>
              )}
            </div>

            {showThumbnails && slides.length > 1 && (
              <div
                className="flex gap-2.5 overflow-x-auto border-t border-border-subtle pt-3.5"
                role="tablist"
                aria-label="Event gallery thumbnails"
              >
                {slides.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View photograph ${idx + 1}: ${slide.title}`}
                      onClick={() => {
                        setDirection(idx >= activeIndex ? 1 : -1);
                        onSelectIndex(idx);
                      }}
                      className={cn(
                        'relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border transition-all sm:h-16 sm:w-24',
                        isActive
                          ? 'border-teal ring-2 ring-teal/35'
                          : 'border-border-subtle opacity-65 hover:opacity-100',
                      )}
                    >
                      <picture className="block h-full w-full">
                        {slide.avifSrc && <source srcSet={slide.avifSrc} type="image/avif" />}
                        {slide.webpSrc && <source srcSet={slide.webpSrc} type="image/webp" />}
                        <img
                          src={slide.image}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover object-[50%_20%]"
                        />
                      </picture>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
