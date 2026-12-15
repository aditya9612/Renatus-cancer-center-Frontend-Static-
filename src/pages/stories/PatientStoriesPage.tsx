import { Play, Quote } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Reveal } from '@/components/animations/Reveal';
import { SpotlightCard } from '@/components/animations/SpotlightCard';
import { DemoBadge } from '@/components/common/DemoBadge';
import { PageHero } from '@/components/common/PageHero';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { VideoPreviewModal } from '@/components/common/VideoPreviewModal';
import { DEMO_STORIES, STORY_TYPES } from '@/data/stories';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { AppointmentCtaSection } from '@/pages/home/AppointmentCtaSection';
import type { PatientStoryItem } from '@/types';
import { cn } from '@/utils/cn';

export default function PatientStoriesPage() {
  useDocumentMeta({
    title: 'Patient Stories | Renatus Cancer Centre',
    description:
      'Sample demonstration patient stories, video testimonials, and caregiver experiences highlighting compassionate oncology care.',
    canonicalPath: '/patient-stories',
  });

  const [selectedType, setSelectedType] =
    useState<'All' | PatientStoryItem['storyType']>('All');
  const [activeVideo, setActiveVideo] = useState<PatientStoryItem | null>(null);

  const filtered = useMemo(() => {
    if (selectedType === 'All') return DEMO_STORIES;
    return DEMO_STORIES.filter((s) => s.storyType === selectedType);
  }, [selectedType]);

  return (
    <>
      <PageHero
        eyebrow="Voices & Experiences"
        title="Patient Stories & Family Perspectives"
        description="Illustrative sample narratives and interactive video-testimonial layout previews demonstrating patient-centred storytelling."
        breadcrumbs={[{ label: 'Patient Stories' }]}
        badge={<DemoBadge label="Sample Demonstration Content Only" variant="navy" />}
      />

      <section className="section-padding bg-soft-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 rounded-2xl border border-gold/40 bg-white p-4 text-xs leading-relaxed text-navy">
            <strong className="font-semibold">Demonstration Notice:</strong> Stories shown on this
            page are illustrative sample placeholders only and do not depict real named hospital
            patients until verified testimonials are provided.
          </div>

          <div className="flex flex-wrap gap-2">
            {STORY_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={cn(
                  'rounded-full px-4 py-2 text-xs font-medium transition-all',
                  selectedType === type
                    ? 'bg-navy text-white shadow-sm'
                    : 'border border-border-subtle bg-white text-muted hover:border-teal/40 hover:text-navy',
                )}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {filtered.map((story, idx) => {
              const isVideo = story.storyType === 'Video Testimonial';
              return (
                <Reveal key={story.id} delay={idx * 0.06}>
                  <SpotlightCard
                    spotlightColor="rgba(198, 165, 107, 0.14)"
                    enableTilt
                    maxTilt={2.5}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white editorial-shadow hover:editorial-shadow-hover"
                  >
                    <article className="flex h-full flex-col">
                      <div className="relative">
                        <ResponsiveImage
                          src={story.image}
                          alt={story.imageAlt}
                          aspectClassName="aspect-[16/10]"
                        />
                        <span className="absolute left-3 top-3 rounded-full bg-navy/85 px-3 py-1 text-[11px] font-medium text-white">
                          {story.storyType}
                        </span>
                        {isVideo && (
                          <button
                            type="button"
                            onClick={() => setActiveVideo(story)}
                            aria-label={`Play demo testimonial: ${story.title}`}
                            className="absolute inset-0 flex items-center justify-center bg-navy/30 transition hover:bg-navy/45"
                          >
                            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-navy shadow-lg transition group-hover:scale-105">
                              <Play className="ml-0.5 h-5 w-5 fill-navy" />
                            </span>
                          </button>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <h2 className="font-serif text-xl font-semibold text-navy">
                            {story.title}
                          </h2>
                          <Quote className="mt-4 h-5 w-5 text-gold" />
                          <blockquote className="mt-2 font-serif text-base italic leading-relaxed text-ink">
                            “{story.quote}”
                          </blockquote>
                          <p className="mt-3 text-xs leading-relaxed text-muted">{story.narrative}</p>
                        </div>

                        <div className="mt-5 border-t border-border-subtle pt-4">
                          <p className="text-sm font-semibold text-navy">{story.patientFirstName}</p>
                          <p className="text-xs text-muted">{story.careContext}</p>
                          {isVideo && (
                            <button
                              type="button"
                              onClick={() => setActiveVideo(story)}
                              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-teal hover:text-navy"
                            >
                              <Play className="h-3.5 w-3.5" />
                              <span>Open Video Transcript Preview</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <VideoPreviewModal story={activeVideo} onClose={() => setActiveVideo(null)} />
      <AppointmentCtaSection />
    </>
  );
}
