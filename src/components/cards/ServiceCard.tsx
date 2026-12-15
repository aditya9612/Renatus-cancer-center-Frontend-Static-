import { ArrowRight } from 'lucide-react';
import type { AnimationEvent } from 'react';
import { Link } from 'react-router-dom';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { useLetterboxReveal } from '@/hooks/useLetterboxReveal';
import type { HospitalServiceItem } from '@/types';

interface ServiceCardProps {
  service: HospitalServiceItem;
  index?: number;
}

export function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const bookingPath = service.bookingDepartment
    ? `/book-appointment?department=${encodeURIComponent(service.bookingDepartment)}`
    : '/book-appointment';

  const {
    containerRef,
    phase,
    prefersReducedMotion,
    markImageReady,
    markAnimationComplete,
  } = useLetterboxReveal();

  const handleMetaAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    if (
      event.target === event.currentTarget &&
      event.animationName === 'renatusLetterboxTextUp'
    ) {
      markAnimationComplete();
    }
  };

  return (
    <article
      ref={containerRef}
      id={`service-${service.id}`}
      data-letterbox-phase={phase}
      data-col={index % 2 === 1 ? 'right' : 'left'}
      className="renatus-service-card group scroll-mt-28 flex h-full flex-col overflow-hidden rounded-[16px] border border-[#E2E8F0] bg-white"
    >
      <div className="renatus-service-media relative aspect-[16/10] w-full overflow-hidden">
        <div className="renatus-letterbox-motion absolute inset-0">
          <ResponsiveImage
            src={service.image}
            alt={service.imageAlt}
            aspectClassName="aspect-[16/10] h-full w-full"
            className="renatus-service-image h-full w-full"
            disableRevealTransition
            onLoadComplete={markImageReady}
          />
        </div>

        {!prefersReducedMotion && phase !== 'complete' && (
          <>
            <div className="renatus-letterbox-curtain" aria-hidden="true" />
            <div
              className="renatus-letterbox-bar renatus-letterbox-bar--top"
              aria-hidden="true"
            />
            <div
              className="renatus-letterbox-bar renatus-letterbox-bar--bottom"
              aria-hidden="true"
            />
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7 lg:p-8">
        <div>
          <div className="renatus-letterbox-heading">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#167C80]">
              <span>{service.numberLabel}</span>
              <span className="mx-1.5 text-[#C6A56B]" aria-hidden="true">
                ·
              </span>
              <span>{service.disciplineTag}</span>
            </p>

            <h3 className="mt-2 font-serif text-[22px] font-semibold leading-[1.28] text-[#102B46] transition-colors duration-300 group-hover:text-[#0F4C81] sm:text-2xl">
              {service.title}
            </h3>
          </div>

          <div
            className="renatus-letterbox-rule mt-3 h-[2.5px] w-10 rounded-full bg-gradient-to-r from-[#167C80] to-[#C6A56B] transition-all duration-300 group-hover:w-16"
            aria-hidden="true"
          />

          <p className="renatus-letterbox-desc mt-4 text-[15px] leading-[1.68] text-[#3B4A5A]">
            {service.description}
          </p>
        </div>

        <div className="renatus-letterbox-meta mt-6 border-t border-[#EDF2F7] pt-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0F4C81]">
            Key Highlights
          </p>
          <ul className="mt-3 space-y-2.5">
            {service.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2.5 text-sm leading-[1.6] text-[#273444]"
              >
                <span
                  className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#167C80] ring-2 ring-[#C6A56B]/25"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="renatus-letterbox-meta mt-auto pt-6"
          onAnimationEnd={handleMetaAnimationEnd}
        >
          <div className="border-t border-[#EEF2F6] pt-4">
            <Link
              to={bookingPath}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0F4C81] transition-colors duration-300 hover:text-[#167C80]"
            >
              <span>Request Consultation</span>
              <ArrowRight
                className="h-3.5 w-3.5 text-[#C6A56B] transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
