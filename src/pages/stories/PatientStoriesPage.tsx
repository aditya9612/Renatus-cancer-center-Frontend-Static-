import { Check, Phone, Quote } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Reveal } from '@/components/animations/Reveal';
import { TestimonialVideoModal } from '@/components/cards/TestimonialCard';
import { PageHero } from '@/components/common/PageHero';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { HOSPITAL_INFO } from '@/data/hospital';
import { getPublishedTestimonials } from '@/data/testimonials';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { AppointmentCtaSection } from '@/pages/home/AppointmentCtaSection';
import type { PatientTestimonialItem } from '@/types';
import { cn } from '@/utils/cn';

type StoryFilter = 'All' | 'PATIENT STORY' | 'FAMILY EXPERIENCE';

const FILTER_LABELS: StoryFilter[] = ['All', 'PATIENT STORY', 'FAMILY EXPERIENCE'];

export default function PatientStoriesPage() {
  useDocumentMeta({
    title: 'Patient Stories | Renatus Cancer Centre',
    description:
      'Verified experiences shared by patients and families cared for at Renatus Cancer Centre in Pune.',
    canonicalPath: '/patient-stories',
  });

  const testimonials = useMemo(() => getPublishedTestimonials(), []);
  const [selectedLabel, setSelectedLabel] = useState<StoryFilter>('All');
  const [activeVideo, setActiveVideo] = useState<PatientTestimonialItem | null>(null);

  const filtered = useMemo(() => {
    if (selectedLabel === 'All') return testimonials;
    return testimonials.filter((item) => (item.storyLabel ?? 'PATIENT STORY') === selectedLabel);
  }, [testimonials, selectedLabel]);

  return (
    <>
      <PageHero
        eyebrow="Voices & Experiences"
        title="Patient Stories & Family Perspectives"
        description="Genuine reflections shared with consent by patients and caregivers who walked through care at Renatus Cancer Centre in Pune."
        breadcrumbs={[{ label: 'Patient Stories' }]}
      />

      <section className="section-padding bg-soft-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-6">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter patient stories">
              {FILTER_LABELS.map((label) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={selectedLabel === label}
                  onClick={() => setSelectedLabel(label)}
                  className={cn(
                    'btn-press min-h-[40px] rounded-lg px-4 py-2 text-xs font-medium',
                    selectedLabel === label
                      ? 'bg-navy text-white shadow-sm'
                      : 'border border-border-subtle bg-white text-muted hover:border-teal/45 hover:text-navy',
                  )}
                >
                  {label === 'All'
                    ? 'All Stories'
                    : label === 'PATIENT STORY'
                      ? 'Patient Stories'
                      : 'Family Experiences'}
                </button>
              ))}
            </div>

            <p className="text-xs font-medium text-muted" aria-live="polite">
              Showing {filtered.length} verified {filtered.length === 1 ? 'story' : 'stories'}
            </p>
          </div>

            <div
              key={selectedLabel}
              className={cn(
                'renatus-filter-enter mt-10 grid grid-cols-1 gap-8',
                filtered.length === 1 ? 'max-w-2xl' : 'md:grid-cols-2',
              )}
            >
            {filtered.map((story, idx) => {
              const displayName = story.isAnonymous
                ? story.anonymousLabel ?? 'Anonymous Patient'
                : story.patientName ?? 'Patient';
              const consentedCategory =
                story.hasTreatmentCategoryConsent && story.treatmentCategory
                  ? story.treatmentCategory
                  : null;

              return (
                <Reveal key={story.id} direction="up" delay={idx * 70} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white editorial-shadow transition-all duration-300 hover:border-teal/35 hover:editorial-shadow-hover">
                    <div className="relative overflow-hidden bg-soft-neutral">
                      <ResponsiveImage
                        src={story.media.src}
                        alt={story.media.alt}
                        sizes="(min-width: 1024px) 580px, 95vw"
                        aspectClassName="aspect-[16/10]"
                        imgClassName={story.media.focalPointClass ?? 'object-center'}
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 text-xs">
                          <span className="rounded-md border border-border-subtle bg-soft-white px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-deep">
                            {story.storyLabel ?? 'PATIENT STORY'}
                          </span>
                          {consentedCategory && (
                            <span className="rounded-md bg-teal/10 px-2.5 py-0.5 font-medium text-teal-dark">
                              {consentedCategory}
                            </span>
                          )}
                          {story.isVerifiedStory && (
                            <span className="inline-flex items-center gap-1 font-medium text-navy/85">
                              <Check className="h-3.5 w-3.5 text-teal-dark" aria-hidden="true" />
                              <span>{story.verifiedLabel ?? 'Verified Feedback'}</span>
                            </span>
                          )}
                        </div>

                        <h2 className="mt-4 font-serif text-[clamp(1.25rem,1.1rem+0.6vw,1.5rem)] font-semibold leading-snug text-navy">
                          {story.headline}
                        </h2>

                        <Quote className="mt-4 h-5 w-5 text-gold-deep" aria-hidden="true" />
                        <blockquote className="mt-2 font-serif text-[clamp(1rem,0.95rem+0.3vw,1.15rem)] italic leading-[1.74] text-ink">
                          “{story.quote}”
                        </blockquote>
                      </div>

                      <div className="mt-6 border-t border-border-subtle pt-4">
                        <p className="font-serif text-base font-semibold text-navy">{displayName}</p>
                        {story.authorRole && (
                          <p className="mt-0.5 text-xs text-muted">{story.authorRole}</p>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal direction="up" delay={90}>
            <div className="mt-12 flex flex-col justify-between gap-4 rounded-2xl border border-border-subtle bg-white p-6 editorial-shadow sm:flex-row sm:items-center">
              <div>
                <h3 className="font-serif text-lg font-semibold text-navy">
                  Share Your Care Experience
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                  Patient and caregiver stories are published strictly with verified consent. To share
                  feedback with our Pune team, please reach out to reception.
                </p>
              </div>
              <a
                href={HOSPITAL_INFO.phoneHref}
                className="btn-press inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-lg border border-border-subtle bg-soft-white px-4 py-2.5 text-xs font-semibold text-navy hover:border-teal hover:text-teal-dark"
              >
                <Phone className="h-3.5 w-3.5 text-teal-dark" aria-hidden="true" />
                <span>Call {HOSPITAL_INFO.phoneDisplay}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <TestimonialVideoModal item={activeVideo} onClose={() => setActiveVideo(null)} />
      <AppointmentCtaSection />
    </>
  );
}
