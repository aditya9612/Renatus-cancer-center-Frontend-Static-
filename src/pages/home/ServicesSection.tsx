import { CalendarCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { ServiceCard } from '@/components/cards/ServiceCard';
import { HOSPITAL_SERVICES } from '@/data/services';

export function ServicesSection() {
  return (
    <section
      id="our-services"
      aria-labelledby="our-services-heading"
      className="section-padding scroll-mt-20 relative overflow-hidden border-t border-[#E2E8F0]/80 bg-white"
    >
      {/* Subtle Architectural Background Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 h-[420px] w-[420px] rounded-full bg-[#102B46]/[0.035] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 h-[380px] w-[380px] rounded-full bg-[#167C80]/[0.045] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 opacity-35"
        style={{
          backgroundImage: 'radial-gradient(rgba(16, 43, 70, 0.11) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.65), transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.65), transparent)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal direction="left" className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#167C80]">
              <span className="h-[2px] w-7 rounded-full bg-[#C6A56B]" aria-hidden="true" />
              <span>Comprehensive Oncology Care</span>
            </div>

            <h2
              id="our-services-heading"
              className="font-serif text-3xl font-semibold leading-[1.18] text-[#102B46] sm:text-4xl lg:text-[42px]"
            >
              Our Services
            </h2>

            <div
              className="mt-3.5 h-[3px] w-14 rounded-full bg-gradient-to-r from-[#167C80] via-[#0F4C81] to-[#C6A56B]"
              aria-hidden="true"
            />

            <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-[17px]">
              Evidence-guided medical, surgical, diagnostic, and supportive oncology services
              coordinated thoughtfully around patient comfort, clarity, and safety.
            </p>
          </Reveal>

          <Reveal direction="right" delay={0.08} className="shrink-0">
            <Link
              to="/book-appointment"
              className="btn-shimmer inline-flex items-center gap-2 rounded-lg border border-[#102B46]/15 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#102B46] shadow-sm transition hover:border-[#167C80]/60 hover:text-[#0F4C81]"
            >
              <CalendarCheck className="h-4 w-4 text-[#167C80]" aria-hidden="true" />
              <span>Plan Your Consultation</span>
            </Link>
          </Reveal>
        </div>

        {/* Responsive Two-Column Service Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8 xl:gap-9">
          {HOSPITAL_SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
