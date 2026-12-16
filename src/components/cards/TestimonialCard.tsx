import { Check, Pause, Play, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { IMAGE_MANIFEST } from '@/data/imageManifest';
import { useModalFocusTrap } from '@/hooks/useModalFocusTrap';
import type { PatientTestimonialItem } from '@/types';
import { cn } from '@/utils/cn';

interface EditorialTestimonialVisualProps {
  item: PatientTestimonialItem;
  index: number;
  onOpenVideo?: (item: PatientTestimonialItem) => void;
}

export function EditorialTestimonialVisual({
  item,
  index,
  onOpenVideo,
}: EditorialTestimonialVisualProps) {
  const [imageError, setImageError] = useState(false);
  const hasVideo = Boolean(item.media.video?.src || item.media.video?.transcript?.length);
  const manifest = IMAGE_MANIFEST[item.media.src];

  return (
    <div className="renatus-story-visual-swap absolute inset-0 h-full w-full overflow-hidden rounded-[20px] sm:rounded-[24px]">
      {!imageError ? (
        <picture className="block h-full w-full">
          {manifest?.avifSrcSet && (
            <source
              srcSet={manifest.avifSrcSet}
              sizes="(min-width: 1024px) 580px, 95vw"
              type="image/avif"
            />
          )}
          {manifest?.webpSrcSet && (
            <source
              srcSet={manifest.webpSrcSet}
              sizes="(min-width: 1024px) 580px, 95vw"
              type="image/webp"
            />
          )}
          <img
            src={item.media.src}
            alt={item.media.alt}
            width={manifest?.width}
            height={manifest?.height}
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding="async"
            draggable={false}
            onError={() => setImageError(true)}
            className={cn(
              'h-full w-full select-none object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
              item.media.focalPointClass ??
              (item.media.kind === 'portrait' ? 'object-top' : 'object-center'),
            )}
          />
        </picture>
      ) : (
        <div
          role="img"
          aria-label={item.media.alt}
          className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#133252] via-[#0B2239] to-[#081726] p-8 text-center"
        >
          <p className="max-w-xs font-serif text-base leading-relaxed text-white/75">
            {item.media.alt}
          </p>
        </div>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071524]/75 via-[#071524]/10 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[20px] ring-1 ring-inset ring-white/12 sm:rounded-[24px]"
      />

      {hasVideo && onOpenVideo && (
        <button
          type="button"
          onClick={() => onOpenVideo(item)}
          className="btn-press absolute bottom-5 left-5 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-[#0A1D31]/85 px-4 py-2.5 text-xs font-medium tracking-wide text-white hover:border-gold/65 hover:bg-navy"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold text-navy-deep">
            <Play className="ml-0.5 h-3 w-3 fill-current" aria-hidden="true" />
          </span>
          <span>Watch Story</span>
          {item.media.video?.durationLabel && (
            <span className="text-[11px] text-white/65">{item.media.video.durationLabel}</span>
          )}
        </button>
      )}
    </div>
  );
}

interface EditorialTestimonialNarrativeProps {
  item: PatientTestimonialItem;
  index: number;
  total: number;
  slideDir?: 'next' | 'prev';
  onOpenVideo?: (item: PatientTestimonialItem) => void;
}

export function EditorialTestimonialNarrative({
  item,
  index,
  total,
  slideDir = 'next',
  onOpenVideo,
}: EditorialTestimonialNarrativeProps) {
  const displayName = item.isAnonymous
    ? item.anonymousLabel ?? 'Anonymous Patient'
    : item.patientName ?? 'Patient';
  const consentedCategory =
    item.hasTreatmentCategoryConsent && item.treatmentCategory ? item.treatmentCategory : null;
  const hasVideo = Boolean(item.media.video?.src || item.media.video?.transcript?.length);

  return (
    <article
      aria-label={`Patient story ${index + 1} of ${total}: ${displayName}`}
      data-slide-dir={slideDir}
      className="renatus-story-swap flex flex-col justify-center"
    >
      <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2">
        <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
          <span>{item.storyLabel ?? 'PATIENT STORY'}</span>
        </span>

        {consentedCategory && (
          <>
            <span className="text-white/25" aria-hidden="true">
              /
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#83D2D5]">
              <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />
              <span>{consentedCategory}</span>
            </span>
          </>
        )}

        {item.isVerifiedStory && (
          <>
            <span className="text-white/25" aria-hidden="true">
              /
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium tracking-wide text-white/80">
              <Check className="h-3.5 w-3.5 text-[#7DD0D3]" aria-hidden="true" />
              <span>{item.verifiedLabel ?? 'Verified Feedback'}</span>
            </span>
          </>
        )}
      </div>

      <h3 className="mt-4 font-serif text-[23px] font-medium leading-[1.26] tracking-[-0.01em] text-white sm:text-[28px] lg:text-[31px] xl:text-[33px]">
        {item.headline}
      </h3>

      <div
        aria-hidden="true"
        className="renatus-quote-rule my-5 h-px w-20 bg-gradient-to-r from-gold via-[#E3C78F] to-transparent sm:my-6"
      />

      <div className="renatus-quote-fade relative">
        <span
          aria-hidden="true"
          className="pointer-events-none block select-none font-serif text-3xl leading-[0.75] text-gold/60"
        >
          “
        </span>
        <blockquote className="mt-2 font-serif text-[17px] font-normal leading-[1.76] text-white/92 sm:text-[18.5px] lg:text-[19.5px]">
          {item.quote}
        </blockquote>
      </div>

      <footer className="renatus-quote-author mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5">
        <div>
          <p className="font-serif text-lg font-semibold tracking-wide text-white sm:text-xl">
            {displayName}
          </p>
          {item.authorRole && (
            <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#83CED1]">
              {item.authorRole}
            </p>
          )}
        </div>

        {hasVideo && onOpenVideo && (
          <button
            type="button"
            onClick={() => onOpenVideo(item)}
            className="btn-press inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/[0.04] px-4 py-2 text-xs font-medium text-gold hover:border-gold hover:bg-gold/10 hover:text-white"
          >
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>Video Testimonial</span>
          </button>
        )}
      </footer>
    </article>
  );
}

interface TestimonialVideoModalProps {
  item: PatientTestimonialItem | null;
  onClose: () => void;
}

export function TestimonialVideoModal({ item, onClose }: TestimonialVideoModalProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useModalFocusTrap(Boolean(item), dialogRef, onClose, closeButtonRef);

  useEffect(() => {
    if (!item) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [item]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Patient story video: ${item.isAnonymous ? item.anonymousLabel ?? 'Anonymous Patient' : item.patientName ?? 'Patient'
        }`}
      className="renatus-backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-[#06121F]/90 p-4"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="renatus-modal-enter relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/15 bg-[#0D243C] text-white shadow-2xl outline-none"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close video story"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-navy-deep/80 text-white transition hover:border-gold hover:text-gold"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div
          className={
            item.media.video?.src
              ? 'aspect-video w-full bg-navy-deep'
              : 'min-h-[240px] w-full bg-navy-deep sm:aspect-video'
          }
        >
          {item.media.video?.src ? (
            <video
              src={item.media.video.src}
              controls
              autoPlay
              playsInline
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="relative flex h-full w-full flex-col justify-between p-6 sm:p-8">
              <img
                src={item.media.src}
                alt={item.media.alt}
                className="absolute inset-0 h-full w-full object-cover opacity-35"
              />
              <div className="relative z-10 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold">
                <span>{item.storyLabel ?? 'PATIENT STORY'}</span>
              </div>
              <div className="relative z-10 space-y-4">
                <blockquote className="font-serif text-lg leading-relaxed text-white sm:text-xl">
                  “{item.media.video?.transcript?.[0] ?? item.quote}”
                </blockquote>
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-navy-deep/75 px-4 py-2 text-xs font-medium text-white"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      <span>Pause Story View</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      <span>Resume Story View</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-white/10 p-6 sm:p-7">
          <h3 className="font-serif text-xl font-semibold text-white">{item.headline}</h3>
          <p className="mt-1.5 text-xs uppercase tracking-[0.16em] text-[#83CED1]">
            {item.isAnonymous ? item.anonymousLabel ?? 'Anonymous Patient' : item.patientName}
          </p>
        </div>
      </div>
    </div>
  );
}
