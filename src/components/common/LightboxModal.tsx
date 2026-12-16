import { ChevronLeft, ChevronRight, ImageOff, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { TouchEvent } from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { IMAGE_MANIFEST } from '@/data/imageManifest';
import { useModalFocusTrap } from '@/hooks/useModalFocusTrap';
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
  const [zoomed, setZoomed] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [trackedIndex, setTrackedIndex] = useState<number | null>(activeIndex);
  const [dragOffsetX, setDragOffsetX] = useState(0);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const isHorizontalSwipe = useRef(false);

  if (activeIndex !== trackedIndex) {
    setTrackedIndex(activeIndex);
    if (zoomed) setZoomed(false);
    if (dragOffsetX !== 0) setDragOffsetX(0);
  }

  useModalFocusTrap(isOpen, dialogRef, onClose, closeButtonRef);

  const goNext = useCallback(() => {
    if (activeIndex === null || slides.length <= 1) return;
    onSelectIndex((activeIndex + 1) % slides.length);
  }, [activeIndex, slides.length, onSelectIndex]);

  const goPrev = useCallback(() => {
    if (activeIndex === null || slides.length <= 1) return;
    onSelectIndex((activeIndex - 1 + slides.length) % slides.length);
  }, [activeIndex, slides.length, onSelectIndex]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight' && slides.length > 1) {
        goNext();
      } else if (event.key === 'ArrowLeft' && slides.length > 1) {
        goPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, slides.length, goNext, goPrev]);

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

    if (isHorizontalSwipe.current) {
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
  const manifest = IMAGE_MANIFEST[current.image];
  const resolvedAvif = current.avifSrc ?? manifest?.avifSrc;
  const resolvedWebp = current.webpSrc ?? manifest?.webpSrc;
  const resolvedWidth = current.width ?? manifest?.width;
  const resolvedHeight = current.height ?? manifest?.height;
  const isImageFailed = Boolean(failedImages[current.id]);
  const isContainMode = fit === 'contain';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="renatus-backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/90 p-3 sm:p-6 lg:p-8"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="renatus-modal-enter relative flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl outline-none"
      >
        <div className="absolute right-3 top-3 z-20 flex items-center gap-2 sm:right-4 sm:top-4">
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            aria-label={zoomed ? 'Reset image zoom' : 'Zoom in image'}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-navy/85 text-white shadow-sm transition hover:bg-teal"
          >
            {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
          </button>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close gallery lightbox"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-navy/85 text-white shadow-sm transition hover:bg-navy"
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
          <div
            style={
              dragOffsetX !== 0
                ? { transform: `translate3d(${dragOffsetX}px, 0, 0)` }
                : undefined
            }
            className={cn(
              'flex h-full w-full items-center justify-center transition-opacity duration-200',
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
                {resolvedAvif && <source srcSet={resolvedAvif} type="image/avif" />}
                {resolvedWebp && <source srcSet={resolvedWebp} type="image/webp" />}
                <img
                  src={current.image}
                  alt={current.imageAlt}
                  width={resolvedWidth}
                  height={resolvedHeight}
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
          </div>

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
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
                {current.category}
              </span>
              <h3 className="mt-1 font-serif text-lg font-semibold text-navy sm:text-xl">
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
              role="group"
              aria-label="Gallery thumbnails"
            >
              {slides.map((slide, idx) => {
                const isActive = idx === activeIndex;
                const thumbManifest = IMAGE_MANIFEST[slide.image];
                return (
                  <button
                    key={slide.id}
                    type="button"
                    aria-pressed={isActive}
                    aria-label={`View photograph ${idx + 1}: ${slide.title}`}
                    onClick={() => onSelectIndex(idx)}
                    className={cn(
                      'relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border transition-all sm:h-16 sm:w-24',
                      isActive
                        ? 'border-teal ring-2 ring-teal/35'
                        : 'border-border-subtle opacity-65 hover:opacity-100',
                    )}
                  >
                    <picture className="block h-full w-full">
                      {(slide.avifSrc ?? thumbManifest?.avifSrc) && (
                        <source srcSet={slide.avifSrc ?? thumbManifest?.avifSrc} type="image/avif" />
                      )}
                      {(slide.webpSrc ?? thumbManifest?.webpSrc) && (
                        <source srcSet={slide.webpSrc ?? thumbManifest?.webpSrc} type="image/webp" />
                      )}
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
      </div>
    </div>
  );
}
