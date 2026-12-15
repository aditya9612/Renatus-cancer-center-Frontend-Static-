import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Pause, Play, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { RENATUS_TOKENS } from '@/config/designTokens';
import type { PatientTestimonialItem } from '@/types';
import { cn } from '@/utils/cn';

const MOTION_EASE = [...RENATUS_TOKENS.motion.easingTuple] as const;

interface EditorialTestimonialVisualProps {
  item: PatientTestimonialItem;
  index: number;
  direction: 1 | -1;
  onOpenVideo?: (item: PatientTestimonialItem) => void;
}

export function EditorialTestimonialVisual({
  item,
  index,
  direction,
  onOpenVideo,
}: EditorialTestimonialVisualProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);
  const hasVideo = Boolean(item.media.video?.src || item.media.video?.transcript?.length);

  return (
    <motion.div
      custom={direction}
      initial={
        prefersReducedMotion
          ? { opacity: 0, zIndex: 2 }
          : {
            clipPath: direction >= 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)',
            opacity: 0.55,
            zIndex: 2,
          }
      }
      animate={{
        clipPath: 'inset(0% 0% 0% 0%)',
        opacity: 1,
        zIndex: 2,
        transition: {
          duration: prefersReducedMotion ? 0.16 : 0.82,
          ease: MOTION_EASE,
        },
      }}
      exit={
        prefersReducedMotion
          ? { opacity: 0, zIndex: 1, transition: { duration: 0.14 } }
          : {
            opacity: 0,
            x: direction >= 0 ? -24 : 24,
            zIndex: 1,
            transition: {
              duration: 0.72,
              ease: MOTION_EASE,
            },
          }
      }
      className="absolute inset-0 h-full w-full overflow-hidden rounded-[20px] sm:rounded-[24px]"
    >
      {!imageError ? (
        <motion.img
          src={item.media.src}
          alt={item.media.alt}
          loading={index === 0 ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          onError={() => setImageError(true)}
          initial={prefersReducedMotion ? false : { scale: 1.07 }}
          animate={{ scale: 1 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.88,
            ease: MOTION_EASE,
          }}
          className={cn(
            'h-full w-full select-none object-cover',
            item.media.focalPointClass ?? (item.media.kind === 'portrait' ? 'object-top' : 'object-center'),
          )}
        />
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

      {/* Atmospheric Luxury Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071524]/75 via-[#071524]/10 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[20px] ring-1 ring-inset ring-white/12 sm:rounded-[24px]"
      />

      {/* Optional Consented Video Story Trigger */}
      {hasVideo && onOpenVideo && (
        <button
          type="button"
          onClick={() => onOpenVideo(item)}
          className="absolute bottom-5 left-5 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-[#0A1D31]/80 px-4 py-2.5 text-xs font-medium tracking-wide text-white backdrop-blur-md transition hover:border-gold/65 hover:bg-[#102B46]"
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
    </motion.div>
  );
}

interface EditorialTestimonialNarrativeProps {
  item: PatientTestimonialItem;
  index: number;
  total: number;
  direction: 1 | -1;
  onOpenVideo?: (item: PatientTestimonialItem) => void;
}

export function EditorialTestimonialNarrative({
  item,
  index,
  total,
  direction,
  onOpenVideo,
}: EditorialTestimonialNarrativeProps) {
  const prefersReducedMotion = useReducedMotion();

  const displayName = item.isAnonymous
    ? item.anonymousLabel ?? 'Anonymous Patient'
    : item.patientName ?? 'Patient';
  const consentedCategory =
    item.hasTreatmentCategoryConsent && item.treatmentCategory ? item.treatmentCategory : null;
  const hasVideo = Boolean(item.media.video?.src || item.media.video?.transcript?.length);

  return (
    <motion.article
      custom={direction}
      aria-label={`Patient story ${index + 1} of ${total}: ${displayName}`}
      initial={
        prefersReducedMotion
          ? { opacity: 0 }
          : {
            opacity: 0,
            x: direction >= 0 ? 40 : -40,
          }
      }
      animate={{
        opacity: 1,
        x: 0,
        transition: {
          duration: prefersReducedMotion ? 0.16 : 0.78,
          delay: prefersReducedMotion ? 0 : 0.1,
          ease: MOTION_EASE,
        },
      }}
      exit={
        prefersReducedMotion
          ? { opacity: 0, transition: { duration: 0.14 } }
          : {
            opacity: 0,
            x: direction >= 0 ? -36 : 36,
            transition: {
              duration: 0.36,
              ease: MOTION_EASE,
            },
          }
      }
      className="col-start-1 row-start-1 flex flex-col justify-center"
    >
      {/* Story Label + Optional Consented Category / Verified Tag */}
      <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2">
        <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
          <span>{item.storyLabel ?? 'PATIENT STORY'}</span>
        </span>

        {consentedCategory && (
          <>
            <span className="text-white/25" aria-hidden="true">
              /
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#7DD0D3]">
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
            <span className="inline-flex items-center gap-1 text-[11px] font-medium tracking-wide text-white/75">
              <Check className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
              <span>{item.verifiedLabel ?? 'Verified Story'}</span>
            </span>
          </>
        )}
      </div>

      {/* Large Emotional Testimonial Heading */}
      <motion.h3
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0.1 : 0.72,
          delay: prefersReducedMotion ? 0 : 0.14,
          ease: MOTION_EASE,
        }}
        className="mt-4 font-serif text-[23px] font-medium leading-[1.26] tracking-[-0.01em] text-white sm:text-[28px] lg:text-[31px] xl:text-[33px]"
      >
        {item.headline}
      </motion.h3>

      {/* Subtle Gold Editorial Accent */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { scaleX: 0.25, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{
          duration: prefersReducedMotion ? 0.1 : 0.74,
          delay: prefersReducedMotion ? 0 : 0.2,
          ease: MOTION_EASE,
        }}
        style={{ transformOrigin: 'left center' }}
        className="my-5 h-[1.5px] w-16 rounded-full bg-gradient-to-r from-gold via-[#E3C78F] to-teal/70 sm:my-6"
      />

      {/* Actual Patient Feedback */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0.1 : 0.76,
          delay: prefersReducedMotion ? 0 : 0.24,
          ease: MOTION_EASE,
        }}
        className="relative"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none block select-none font-serif text-4xl leading-[0.65] text-gold/45"
        >
          “
        </span>
        <blockquote className="mt-2 font-serif text-[17px] font-normal leading-[1.74] text-white/90 sm:text-[18.5px] lg:text-[19.5px]">
          {item.quote}
        </blockquote>
      </motion.div>

      {/* Approved Patient Identification or Anonymous Display */}
      <motion.footer
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0.1 : 0.72,
          delay: prefersReducedMotion ? 0 : 0.34,
          ease: MOTION_EASE,
        }}
        className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5"
      >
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
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/[0.04] px-4 py-2 text-xs font-medium text-gold transition hover:border-gold hover:bg-gold/10 hover:text-white"
          >
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>Video Testimonial</span>
          </button>
        )}
      </motion.footer>
    </motion.article>
  );
}

interface TestimonialVideoModalProps {
  item: PatientTestimonialItem | null;
  onClose: () => void;
}

export function TestimonialVideoModal({ item, onClose }: TestimonialVideoModalProps) {
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Patient story video: ${item.isAnonymous ? item.anonymousLabel ?? 'Anonymous Patient' : item.patientName ?? 'Patient'}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06121F]/90 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/15 bg-[#0D243C] text-white shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video story"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-navy-deep/80 text-white transition hover:border-gold hover:text-gold"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="aspect-video w-full bg-navy-deep">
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
                      className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-navy-deep/75 px-4 py-2 text-xs font-medium text-white backdrop-blur-sm"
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
                {item.isAnonymous
                  ? item.anonymousLabel ?? 'Anonymous Patient'
                  : item.patientName}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
