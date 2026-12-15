import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  Droplets,
  Expand,
  Heart,
  HeartHandshake,
  Images,
  Info,
  MapPin,
  Phone,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Syringe,
  UserCheck,
  Users,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { DemoBadge } from '@/components/common/DemoBadge';
import type { LightboxSlide } from '@/components/common/LightboxModal';
import { LightboxModal } from '@/components/common/LightboxModal';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { RENATUS_EVENTS, SURVIVORS_DAY_EVENT_ID } from '@/data/events';
import { HOSPITAL_INFO } from '@/data/hospital';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import NotFoundPage from '@/pages/legal/NotFoundPage';
import type { EventItem } from '@/types';
import { cn } from '@/utils/cn';

interface RelatedInitiativesProps {
  events: EventItem[];
  onWhiteBg?: boolean;
}

function RelatedInitiatives({ events, onWhiteBg = false }: RelatedInitiativesProps) {
  if (events.length === 0) return null;

  return (
    <section
      className={
        onWhiteBg
          ? 'border-t border-border-subtle bg-white py-12 sm:py-16'
          : 'border-t border-border-subtle bg-soft-white py-12 sm:py-16'
      }
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-serif text-2xl font-semibold text-navy">
            More Initiatives at Renatus
          </h2>
          <Link
            to="/events"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-teal hover:text-navy"
          >
            <span>All Events &amp; Activities</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div
          className={cn(
            'mt-6 grid grid-cols-1 gap-6',
            events.length >= 3 ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2',
          )}
        >
          {events.map((other) => (
            <Link
              key={other.id}
              to={`/events/${other.slug}`}
              className={
                onWhiteBg
                  ? 'group flex flex-col justify-between gap-4 rounded-2xl border border-border-subtle bg-soft-white p-6 transition hover:border-teal/40 hover:bg-white hover:editorial-shadow sm:flex-row sm:items-center'
                  : 'group flex flex-col justify-between gap-4 rounded-2xl border border-border-subtle bg-white p-6 transition hover:border-teal/40 hover:editorial-shadow sm:flex-row sm:items-center'
              }
            >
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-teal">
                  {other.category}
                  {other.verifiedDate ? ` · ${other.verifiedDate}` : ''}
                </span>
                <h3 className="mt-1.5 font-serif text-xl font-semibold text-navy transition-colors group-hover:text-teal">
                  {other.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted sm:text-sm">
                  {other.shortDescription}
                </p>
              </div>
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-white text-navy transition group-hover:border-teal group-hover:bg-teal group-hover:text-white">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function EventDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const event = RENATUS_EVENTS.find((e) => e.slug === slug);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useDocumentMeta({
    title: event ? `${event.title} | Renatus Cancer Centre` : 'Event Not Found',
    description: event?.shortDescription ?? 'Requested event details not found.',
    canonicalPath: event ? `/events/${event.slug}` : '/events',
  });

  const gallerySlides: LightboxSlide[] = useMemo(() => {
    if (!event) return [];

    if (event.gallery && event.gallery.length > 0) {
      return event.gallery.map((photo) => ({
        id: photo.id,
        title: photo.title,
        category: `${event.category} · ${photo.roleLabel}`,
        description: photo.caption,
        image: photo.image,
        webpSrc: photo.webpSrc,
        avifSrc: photo.avifSrc,
        imageAlt: photo.imageAlt,
        width: photo.width,
        height: photo.height,
        hideBadge: true,
      }));
    }

    return [
      {
        id: `${event.id}-cover`,
        title: event.title,
        category: event.category,
        description: event.placeholderNotice ?? event.shortDescription,
        image: event.image,
        webpSrc: event.webpSrc,
        avifSrc: event.avifSrc,
        imageAlt: event.imageAlt,
        width: event.imageWidth,
        height: event.imageHeight,
        badgeLabel: event.isPlaceholderCover ? 'Illustrative Neutral Placeholder' : undefined,
        hideBadge: !event.isPlaceholderCover,
      },
    ];
  }, [event]);

  if (!event) {
    return <NotFoundPage />;
  }

  const otherEvents = RENATUS_EVENTS.filter((item) => item.id !== event.id);
  const hasGallery = Boolean(event.gallery && event.gallery.length > 0);
  const isCampEvent = event.id === 'evt-blood-donation-camp-2026';
  const isSurvivorsDay = event.id === SURVIVORS_DAY_EVENT_ID;

  return (
    <>
      {/* Editorial Light Header */}
      <section className="relative overflow-hidden border-b border-border-subtle bg-gradient-to-b from-white via-[#F9FBFD] to-soft-white pb-10 pt-28 sm:pb-14 sm:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-24 h-72 w-72 rounded-full bg-teal/8 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <Breadcrumbs
              items={[
                { label: 'Events & Activities', to: '/events' },
                { label: event.title },
              ]}
            />
            <Link
              to="/events"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-teal transition-colors hover:text-navy"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Events</span>
            </Link>
          </div>

          <Reveal direction="up" distance={14} className="max-w-4xl">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-full bg-navy px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                {event.category}
              </span>

              {event.verifiedDate && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-teal/25 bg-teal/8 px-3 py-1 text-xs font-medium text-navy">
                  <Calendar className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                  <span>{event.verifiedDate}</span>
                </span>
              )}

              <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-white px-3 py-1 text-xs font-medium text-muted">
                <MapPin className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                <span>{event.location}</span>
              </span>

              {event.speaker && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-teal/25 bg-white px-3 py-1 text-xs font-medium text-navy">
                  <UserCheck className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                  <span>{event.speaker.name}</span>
                </span>
              )}

              {event.isPlaceholderCover && (
                <DemoBadge label="Event Photos Pending Upload" variant="subtle" />
              )}
            </div>

            <h1 className="font-serif text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-navy sm:text-4xl lg:text-5xl">
              {event.title}
            </h1>

            {event.subtitle && (
              <p className="mt-3 text-base font-medium text-teal sm:text-lg">{event.subtitle}</p>
            )}
          </Reveal>
        </div>
      </section>

      {/* Main Cover Photograph */}
      <section className="bg-white pt-8 sm:pt-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="up" distance={16}>
            <div className="overflow-hidden rounded-2xl border border-border-subtle bg-soft-white editorial-shadow">
              <button
                type="button"
                onClick={() => setLightboxIndex(0)}
                aria-label={`Expand cover visual for ${event.title}`}
                className="group relative block w-full cursor-zoom-in text-left focus-visible:outline-none"
              >
                <ResponsiveImage
                  src={event.image}
                  webpSrc={event.webpSrc}
                  avifSrc={event.avifSrc}
                  webpSrcSet={event.webpSrcSet}
                  avifSrcSet={event.avifSrcSet}
                  sizes="(min-width: 1200px) 1152px, 95vw"
                  width={event.imageWidth}
                  height={event.imageHeight}
                  naturalAspect
                  fit="contain"
                  priority
                  alt={event.imageAlt}
                  className="w-full bg-soft-white"
                  imgClassName="group-hover:scale-[1.015]"
                />
                <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-navy/85 px-3.5 py-2 text-xs font-medium text-white shadow-md backdrop-blur-sm transition group-hover:bg-teal">
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{hasGallery ? 'View in Lightbox' : 'Inspect Visual'}</span>
                </span>
              </button>

              {event.isPlaceholderCover && event.placeholderNotice && (
                <div className="flex items-start gap-2.5 border-t border-border-subtle bg-soft-white/90 px-5 py-3.5 text-xs leading-relaxed text-muted sm:px-6">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <p>{event.placeholderNotice}</p>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Narrative, Clinical Demonstration & Event Summary */}
      <section className="bg-white py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Main Story */}
            <div className="space-y-8 lg:col-span-7">
              <Reveal direction="up" distance={14}>
                <div>
                  <div className="mb-3 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-teal">
                    <span className="h-px w-6 bg-gold" aria-hidden="true" />
                    <span>Event Overview</span>
                  </div>
                  <h2 className="font-serif text-2xl font-semibold text-navy sm:text-3xl">
                    About This Initiative
                  </h2>

                  <div className="mt-5 space-y-4">
                    {event.fullDescription.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-base leading-[1.78] text-ink/90 sm:text-[17px]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Clinical Demonstration Block (Event 1) */}
              {event.clinicalDemonstration && (
                <Reveal direction="up" distance={16} delay={0.05}>
                  <div className="rounded-2xl border border-teal/20 bg-soft-white p-6 sm:p-8">
                    <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-teal">
                      <Stethoscope className="h-4 w-4 text-teal" aria-hidden="true" />
                      <span>{event.clinicalDemonstration.eyebrow}</span>
                    </div>

                    <h3 className="mt-2.5 font-serif text-xl font-semibold text-navy sm:text-2xl">
                      {event.clinicalDemonstration.title}
                    </h3>

                    <div className="mt-4 space-y-3.5">
                      {event.clinicalDemonstration.paragraphs.map((para) => (
                        <p key={para} className="text-sm leading-[1.75] text-ink/90 sm:text-base">
                          {para}
                        </p>
                      ))}
                    </div>

                    {event.clinicalDemonstration.placeholderImage && (
                      <div className="mt-6 overflow-hidden rounded-xl border border-border-subtle bg-white">
                        <ResponsiveImage
                          src={event.clinicalDemonstration.placeholderImage}
                          alt={
                            event.clinicalDemonstration.placeholderAlt ??
                            'Clinical demonstration placeholder'
                          }
                          width={1200}
                          height={800}
                          naturalAspect
                          fit="contain"
                          disableRevealTransition
                        />
                        {event.clinicalDemonstration.placeholderNote && (
                          <div className="flex items-start gap-2 border-t border-border-subtle bg-white px-4 py-3 text-xs leading-relaxed text-muted">
                            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" aria-hidden="true" />
                            <span>{event.clinicalDemonstration.placeholderNote}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </Reveal>
              )}

              {/* Key Highlights of the Session (Structured Cards) or Checklist Fallback */}
              {event.sessionHighlights && event.sessionHighlights.length > 0 ? (
                <Reveal direction="up" distance={16} delay={0.08}>
                  <div className="rounded-2xl border border-teal/20 bg-soft-white/70 p-6 sm:p-8">
                    <div className="mb-2 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-teal">
                      <span className="h-px w-6 bg-gold" aria-hidden="true" />
                      <span>
                        {isSurvivorsDay
                          ? 'Courage. Togetherness. Hope.'
                          : isCampEvent
                            ? 'Initiative Focus Areas'
                            : 'Session Focus Areas'}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-navy">
                      {isSurvivorsDay
                        ? 'Event Themes & Pillars'
                        : isCampEvent
                          ? 'Key Highlights of the Initiative'
                          : 'Key Highlights of the Session'}
                    </h3>

                    <div className="mt-6 space-y-4">
                      {event.sessionHighlights.map((highlight) => {
                        const IconComponent =
                          highlight.iconKey === 'vaccination'
                            ? Syringe
                            : highlight.iconKey === 'screening'
                              ? SearchCheck
                              : highlight.iconKey === 'donation'
                                ? Droplets
                                : highlight.iconKey === 'community' ||
                                    highlight.iconKey === 'togetherness'
                                  ? Users
                                  : highlight.iconKey === 'courage'
                                    ? Heart
                                    : highlight.iconKey === 'hope'
                                      ? Sparkles
                                      : ShieldCheck;

                        return (
                          <div
                            key={highlight.id}
                            className="group flex items-start gap-4 rounded-xl border border-border-subtle bg-white p-5 transition-all duration-300 hover:border-teal/40 hover:editorial-shadow"
                          >
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-teal/15 bg-teal/8 text-teal transition-colors group-hover:bg-teal group-hover:text-white">
                              <IconComponent className="h-5 w-5" aria-hidden="true" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2.5">
                                <span className="text-[11px] font-semibold tracking-[0.16em] text-gold">
                                  {highlight.numberLabel}
                                </span>
                                <h4 className="font-serif text-lg font-semibold text-navy sm:text-[19px]">
                                  {highlight.title}
                                </h4>
                              </div>
                              <p className="mt-1.5 text-sm leading-relaxed text-muted sm:text-[15px]">
                                {highlight.description}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </Reveal>
              ) : (
                <Reveal direction="up" distance={16} delay={0.08}>
                  <div className="rounded-2xl border border-border-subtle bg-white p-6 sm:p-8">
                    <h3 className="font-serif text-xl font-semibold text-navy">
                      Key Programme Highlights
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {event.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-ink sm:text-[15px]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )}

              {/* Event Conclusion & Impact Callout */}
              {event.conclusion && (
                <Reveal direction="up" distance={16} delay={0.1}>
                  <div className="relative overflow-hidden rounded-2xl border border-navy/15 bg-gradient-to-br from-navy via-navy to-navy-deep p-6 text-white editorial-shadow sm:p-8">
                    <div
                      aria-hidden="true"
                      className={cn(
                        'pointer-events-none -right-16 -top-16 absolute h-48 w-48 rounded-full blur-3xl',
                        isSurvivorsDay ? 'bg-[#845EC2]/28' : 'bg-teal/25',
                      )}
                    />
                    <div className="relative">
                      <div className="mb-2.5 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                        <span className="h-px w-6 bg-gold" aria-hidden="true" />
                        <span>{event.conclusion.eyebrow ?? 'Event Conclusion'}</span>
                      </div>

                      <h3 className="font-serif text-xl font-semibold leading-snug text-white sm:text-2xl">
                        {event.conclusion.title}
                      </h3>

                      <p className="mt-3 text-sm leading-[1.78] text-white/88 sm:text-base">
                        {event.conclusion.summary}
                      </p>

                      {event.conclusion.pillars.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2.5 border-t border-white/15 pt-5">
                          {event.conclusion.pillars.map((pillar) => (
                            <span
                              key={pillar}
                              className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm"
                            >
                              <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                              <span>{pillar}</span>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </Reveal>
              )}
            </div>

            {/* Right Sidebar */}
            <aside className="lg:col-span-5">
              <div className="space-y-6 lg:sticky lg:top-28">
                <div className="rounded-2xl border border-border-subtle bg-soft-white p-6 sm:p-7">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">
                    Event Details
                  </span>
                  <h3 className="mt-1.5 font-serif text-xl font-semibold text-navy">
                    Initiative Summary
                  </h3>

                  <dl className="mt-5 space-y-4 border-t border-border-subtle pt-5 text-sm">
                    <div className="flex items-start justify-between gap-4">
                      <dt className="text-muted">Category</dt>
                      <dd className="text-right font-medium text-navy">{event.category}</dd>
                    </div>

                    {event.organisedBy && (
                      <div className="flex items-start justify-between gap-4">
                        <dt className="text-muted">Organised By</dt>
                        <dd className="text-right font-medium text-navy">{event.organisedBy}</dd>
                      </div>
                    )}

                    {event.speaker && (
                      <div className="border-t border-border-subtle pt-4">
                        <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                          <UserCheck className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                          <span>Speaker</span>
                        </dt>
                        <dd className="mt-1.5">
                          <p className="font-serif text-base font-semibold text-navy">
                            {event.speaker.name}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-teal">
                            {event.speaker.designation}
                          </p>
                        </dd>
                      </div>
                    )}

                    {event.verifiedDate && (
                      <div className="flex items-start justify-between gap-4">
                        <dt className="text-muted">Date</dt>
                        <dd className="text-right font-medium text-navy">{event.verifiedDate}</dd>
                      </div>
                    )}

                    <div className="flex items-start justify-between gap-4">
                      <dt className="text-muted">Location</dt>
                      <dd className="text-right font-medium text-navy">{event.location}</dd>
                    </div>

                    {event.associatedOrganisation && (
                      <div className="border-t border-border-subtle pt-4">
                        <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                          <Building2 className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                          <span>Associated Organisation</span>
                        </dt>
                        <dd className="mt-1.5 text-xs leading-relaxed font-medium text-navy sm:text-sm">
                          {event.associatedOrganisation}
                        </dd>
                      </div>
                    )}

                    {event.partners && event.partners.length > 0 && (
                      <div className="border-t border-border-subtle pt-4">
                        <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                          <HeartHandshake className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                          <span>Organised With</span>
                        </dt>
                        <dd className="mt-2.5 flex flex-wrap gap-2">
                          {event.partners.map((partner) => (
                            <span
                              key={partner}
                              className="rounded-full border border-border-subtle bg-white px-3 py-1 text-xs font-medium text-navy"
                            >
                              {partner}
                            </span>
                          ))}
                        </dd>
                      </div>
                    )}
                  </dl>

                  {hasGallery && event.gallery && (
                    <div className="mt-6 border-t border-border-subtle pt-5">
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(0)}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-teal/35 bg-white px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-navy transition hover:border-teal hover:bg-teal/5 hover:text-teal"
                      >
                        <Images className="h-4 w-4 text-teal" aria-hidden="true" />
                        <span>Open Photo Gallery ({event.gallery.length})</span>
                      </button>
                    </div>
                  )}

                  <div className="mt-6 border-t border-border-subtle pt-5">
                    <p className="text-xs leading-relaxed text-muted">
                      For upcoming medical education sessions or community outreach inquiries at
                      Renatus Cancer Centre, Pune:
                    </p>
                    <div className="mt-3.5 flex flex-col gap-2.5 sm:flex-row lg:flex-col">
                      <a
                        href={HOSPITAL_INFO.phoneHref}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-3 text-xs font-semibold tracking-wide text-white transition hover:bg-teal"
                      >
                        <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        <span>Call {HOSPITAL_INFO.phoneDisplay}</span>
                      </a>
                      <Link
                        to="/contact"
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-border-subtle bg-white px-4 py-3 text-xs font-semibold tracking-wide text-navy transition hover:border-teal hover:text-teal"
                      >
                        <span>Contact Renatus Centre</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Responsive Event Photography Gallery (Authentic Photos Preserving Aspect Ratios) */}
      {hasGallery && event.gallery && (
        <section
          aria-labelledby="event-gallery-heading"
          className="section-padding border-t border-border-subtle bg-soft-white"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal direction="up" distance={14}>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <div className="mb-2.5 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-teal">
                    <span className="h-px w-6 bg-gold" aria-hidden="true" />
                    <span>Event Photography</span>
                  </div>
                  <h2
                    id="event-gallery-heading"
                    className="font-serif text-2xl font-semibold text-navy sm:text-3xl"
                  >
                    {isSurvivorsDay
                      ? 'Captured Moments from the Celebration'
                      : isCampEvent
                        ? 'Captured Moments from the Camp'
                        : 'Captured Moments from the Session'}
                  </h2>
                </div>

                <p className="text-xs font-medium text-muted">
                  Click any photograph to open full-resolution lightbox · Swipe supported on mobile
                </p>
              </div>
            </Reveal>

            <div
              className={
                event.gallery.length === 3
                  ? 'mt-8 grid grid-cols-1 items-start gap-7 md:grid-cols-2 lg:grid-cols-3'
                  : 'mt-8 columns-1 gap-7 md:columns-2'
              }
            >
              {event.gallery.map((photo, idx) => (
                <Reveal
                  key={photo.id}
                  delay={idx * 0.06}
                  className={event.gallery?.length === 3 ? '' : 'mb-7 break-inside-avoid'}
                >
                  <figure className="overflow-hidden rounded-2xl border border-border-subtle bg-white editorial-shadow transition-shadow duration-300 hover:editorial-shadow-hover">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Expand ${photo.roleLabel}: ${photo.title}`}
                      className="group relative block w-full cursor-zoom-in text-left focus-visible:outline-none"
                    >
                      <ResponsiveImage
                        src={photo.image}
                        webpSrc={photo.webpSrc}
                        avifSrc={photo.avifSrc}
                        webpSrcSet={photo.webpSrcSet}
                        avifSrcSet={photo.avifSrcSet}
                        sizes={
                          event.gallery?.length === 3
                            ? '(min-width: 1024px) 360px, (min-width: 768px) 46vw, 94vw'
                            : '(min-width: 1024px) 540px, (min-width: 768px) 46vw, 94vw'
                        }
                        width={photo.width}
                        height={photo.height}
                        naturalAspect
                        fit="contain"
                        alt={photo.imageAlt}
                        className="w-full bg-soft-white"
                        imgClassName="group-hover:scale-[1.02]"
                      />
                      <span className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-navy/85 text-white shadow-sm backdrop-blur-sm transition group-hover:bg-teal">
                        <Expand className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>

                    <figcaption className="border-t border-border-subtle p-5">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-teal">
                        {photo.roleLabel}
                      </span>
                      <h3 className="mt-1 font-serif text-lg font-semibold text-navy">
                        {photo.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">
                        {photo.caption}
                      </p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related / Other Events Navigation */}
      <RelatedInitiatives events={otherEvents} onWhiteBg={hasGallery} />

      <LightboxModal
        slides={gallerySlides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
        fit="contain"
        showThumbnails={gallerySlides.length > 1}
      />
    </>
  );
}
