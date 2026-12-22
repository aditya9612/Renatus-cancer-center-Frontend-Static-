import { Expand } from 'lucide-react';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';

export interface HeroShowcaseMedia {
  src: string;
  alt: string;
  doctorName: string;
  doctorCredentials: string;
  width?: number;
  height?: number;
  sizes?: string;
}

interface HeroVisualAssemblyProps {
  onOpenLightbox: (index?: number) => void;
  media?: HeroShowcaseMedia;
}

const PRIMARY_HERO_MEDIA: HeroShowcaseMedia = {
  src: '/images/dr-shefali-deshpande.jpg',
  alt: 'Dr. Shefali Deshpande, Medical Oncologist at Renatus Cancer Centre in Pune, seated in her consultation suite',
  doctorName: 'Dr. Shefali Deshpande',
  doctorCredentials: 'Medical Oncologist · MBBS, MD',
  width: 1024,
  height: 1536,
  sizes: '(min-width: 1280px) 344px, (min-width: 1024px) 318px, (min-width: 768px) 304px, 92vw',
};

/**
 * Editorial portrait showcase for the Hero Section.
 * Frames one authentic Renatus clinician photograph with disciplined proportions,
 * crisp warm-gold architectural borders, and an accessible lightbox gallery trigger.
 */
export function HeroVisualAssembly({
  onOpenLightbox,
  media = PRIMARY_HERO_MEDIA,
}: HeroVisualAssemblyProps) {
  return (
    <figure className="renatus-hero-visual-enter mx-auto w-full max-w-[375px] sm:max-w-[395px] md:ml-auto md:mr-0 md:max-w-[304px] lg:max-w-[318px] xl:max-w-[344px]">
      <button
        type="button"
        onClick={() => onOpenLightbox(0)}
        aria-label="Inspect Renatus Cancer Centre care environments in fullscreen lightbox"
        className="group block w-full cursor-zoom-in rounded-2xl border border-[#DFC796]/35 bg-[#0A1D31] p-1.5 text-left shadow-[0_28px_60px_-20px_rgba(3,10,20,0.75)] transition-colors duration-200 hover:border-[#E6CA95]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6CA95] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1F33] lg:p-2"
      >
        <div className="relative aspect-[16/9.2] w-full overflow-hidden rounded-xl bg-[#0D233A] min-[480px]:aspect-[16/9.4] md:aspect-[4/3.65] lg:aspect-[4/3.7]">
          <ResponsiveImage
            src={media.src}
            alt={media.alt}
            priority
            width={media.width}
            height={media.height}
            sizes={media.sizes}
            className="h-full w-full"
            imgClassName="h-full w-full object-cover object-[50%_15%] md:object-[50%_13%]"
            disableRevealTransition
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#081726]/40 to-transparent"
          />
        </div>

        <figcaption className="mt-1.5 flex flex-wrap items-center justify-between gap-1.5 rounded-xl border border-white/[0.08] bg-[#081625]/95 px-2.5 py-1.5 min-[360px]:flex-nowrap sm:mt-2 lg:px-3 lg:py-2">
          <div className="min-w-0">
            <p className="font-serif text-[12.5px] font-semibold leading-tight text-white min-[375px]:text-[13px] lg:text-[13.5px] xl:text-sm">
              {media.doctorName}
            </p>
            <p className="mt-0.5 text-[10px] font-medium tracking-[0.01em] text-[#DFC796] lg:text-[10.5px] xl:text-[11px] xl:tracking-[0.015em]">
              {media.doctorCredentials}
            </p>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.05] px-2 py-1 text-[10px] font-medium text-white/95 transition-colors duration-200 group-hover:border-[#E6CA95]/70 group-hover:bg-teal lg:gap-1.5 lg:px-2.5 lg:text-[10.5px] xl:text-[11px]">
            <Expand
              className="h-3 w-3 shrink-0 text-[#E6CA95] transition-colors group-hover:text-white"
              aria-hidden="true"
            />
            <span>Clinic Gallery</span>
          </span>
        </figcaption>
      </button>
    </figure>
  );
}
