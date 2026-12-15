import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Swiper as SwiperInstance } from 'swiper';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Reveal } from '@/components/animations/Reveal';
import { DoctorCard } from '@/components/cards/DoctorCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import { DEMO_DOCTORS, DOCTOR_SPECIALTIES } from '@/data/doctors';
import type { DoctorSpecialty } from '@/types';
import { cn } from '@/utils/cn';

export function ExpertsSection() {
  const [selectedSpecialty, setSelectedSpecialty] = useState<'All' | DoctorSpecialty>('All');
  const swiperRef = useRef<SwiperInstance | null>(null);

  const filteredDoctors = useMemo(() => {
    if (selectedSpecialty === 'All') return DEMO_DOCTORS;
    return DEMO_DOCTORS.filter((doc) => doc.specialisation === selectedSpecialty);
  }, [selectedSpecialty]);

  return (
    <section className="section-padding bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal direction="left">
            <SectionHeading
              eyebrow="Our Medical Experts"
              title="Dedicated Oncology, Breast Surgery & Nutrition Specialists"
              description="Meet our Medical Oncology specialist alongside illustrative preview profiles across Breast Surgery and Clinical Nutrition (placeholder profiles are labeled Demo Profile)."
            />
          </Reveal>

          <Reveal direction="right" delay={0.08} className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous doctor"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 bg-soft-white text-navy shadow-sm transition hover:border-teal hover:text-teal"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next doctor"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 bg-soft-white text-navy shadow-sm transition hover:border-teal hover:text-teal"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <Link
              to="/experts"
              className="ml-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-teal hover:text-navy"
            >
              <span>All Experts</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>

        {/* Specialty Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter specialists by category"
        >
          {DOCTOR_SPECIALTIES.map((spec) => (
            <button
              key={spec}
              type="button"
              role="tab"
              aria-selected={selectedSpecialty === spec}
              onClick={() => setSelectedSpecialty(spec)}
              className={cn(
                'rounded-full px-4 py-2 text-xs font-medium transition-all',
                selectedSpecialty === spec
                  ? 'bg-navy text-white shadow-sm'
                  : 'border border-border-subtle bg-soft-white text-muted hover:border-teal/40 hover:text-navy',
              )}
            >
              {spec}
            </button>
          ))}
        </div>

        <Reveal delay={0.08} className="mt-10">
          <Swiper
            key={selectedSpecialty}
            className="experts-swiper"
            modules={[Navigation]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            spaceBetween={24}
            slidesPerView={1.1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: Math.min(3, Math.max(1, filteredDoctors.length)) },
            }}
          >
            {filteredDoctors.map((doctor) => (
              <SwiperSlide key={doctor.id}>
                <DoctorCard doctor={doctor} />
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
      </div>
    </section>
  );
}
