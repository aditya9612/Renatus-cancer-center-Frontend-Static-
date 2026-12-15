import { AnimatePresence, motion } from 'framer-motion';
import { Pause, Play, Volume2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DemoBadge } from '@/components/common/DemoBadge';
import type { PatientStoryItem } from '@/types';

interface VideoPreviewModalProps {
  story: PatientStoryItem | null;
  onClose: () => void;
}

function VideoModalContent({
  story,
  onClose,
}: {
  story: PatientStoryItem;
  onClose: () => void;
}) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeCaptionIndex, setActiveCaptionIndex] = useState(0);
  const transcript = story.videoTranscript ?? [story.quote];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (!isPlaying || transcript.length <= 1) return;
    const interval = window.setInterval(() => {
      setActiveCaptionIndex((prev) => (prev + 1) % transcript.length);
    }, 3500);
    return () => window.clearInterval(interval);
  }, [isPlaying, transcript.length]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Demo video preview: ${story.title}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/88 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 16, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video testimonial modal"
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-navy/80 text-white transition hover:bg-navy"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative aspect-video w-full overflow-hidden bg-navy">
          <img
            src={story.image}
            alt={story.imageAlt}
            className="h-full w-full object-cover opacity-55 transition-transform duration-[4000ms]"
            style={{ transform: isPlaying ? 'scale(1.05)' : 'scale(1)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-navy/30" />

          <div className="absolute left-5 top-5 flex items-center gap-2">
            <DemoBadge label="Demo Video Testimonial Preview" variant="overlay" />
            {story.videoDuration && (
              <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white">
                {story.videoDuration}
              </span>
            )}
          </div>

          <div className="absolute inset-x-6 bottom-6 space-y-4">
            <div className="rounded-xl border border-white/15 bg-navy/75 p-4 text-white backdrop-blur-md">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-gold">
                Interactive Transcript Preview
              </p>
              <p className="mt-1.5 text-sm leading-relaxed sm:text-base">
                {transcript[activeCaptionIndex]}
              </p>
            </div>

            <div className="flex items-center justify-between gap-4 text-white">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-lg bg-teal px-3.5 py-2 text-xs font-medium text-white transition hover:bg-teal-dark"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      <span>Pause Preview</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      <span>Play Preview</span>
                    </>
                  )}
                </button>
                <span className="inline-flex items-center gap-1.5 text-xs text-white/75">
                  <Volume2 className="h-3.5 w-3.5 text-gold" />
                  Audio track placeholder — captions active
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {transcript.map((line, idx) => (
                  <button
                    key={line}
                    type="button"
                    aria-label={`Jump to caption ${idx + 1}`}
                    onClick={() => setActiveCaptionIndex(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeCaptionIndex ? 'w-6 bg-gold' : 'w-2 bg-white/40'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="p-6">
          <h3 className="font-serif text-xl font-semibold text-navy">{story.title}</h3>
          <p className="mt-1 text-xs font-medium uppercase tracking-wider text-teal">
            {story.patientFirstName} · {story.careContext}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{story.narrative}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function VideoPreviewModal({ story, onClose }: VideoPreviewModalProps) {
  return (
    <AnimatePresence>
      {story && <VideoModalContent key={story.id} story={story} onClose={onClose} />}
    </AnimatePresence>
  );
}
