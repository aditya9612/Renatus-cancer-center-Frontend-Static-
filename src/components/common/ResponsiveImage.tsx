import { ImageOff } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/utils/cn';

interface ResponsiveImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClassName?: string;
  priority?: boolean;
  webpSrc?: string;
  avifSrc?: string;
  webpSrcSet?: string;
  avifSrcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
  fit?: 'cover' | 'contain';
  naturalAspect?: boolean;
  disableRevealTransition?: boolean;
  onLoadComplete?: () => void;
}

/**
 * Supports progressive AVIF/WebP sources and responsive srcSets when provided,
 * explicit width/height and aspect ratio preservation to avoid layout shift (CLS),
 * lazy loading for below-the-fold assets, and graceful fallback visuals.
 */
export function ResponsiveImage({
  src,
  alt,
  className,
  imgClassName,
  aspectClassName,
  priority = false,
  webpSrc,
  avifSrc,
  webpSrcSet,
  avifSrcSet,
  sizes,
  width,
  height,
  fit = 'cover',
  naturalAspect = false,
  disableRevealTransition = false,
  onLoadComplete,
}: ResponsiveImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(priority);
  const [prevSrc, setPrevSrc] = useState(src);

  if (src !== prevSrc) {
    setPrevSrc(src);
    setHasError(false);
    setLoaded(priority);
  }

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
      onLoadComplete?.();
    }
  }, [src, onLoadComplete]);

  const aspectStyle =
    naturalAspect && width && height && !aspectClassName
      ? { aspectRatio: `${width} / ${height}` }
      : undefined;

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        style={aspectStyle}
        className={cn(
          'flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-navy/5 to-teal/10 p-6 text-center text-xs text-muted',
          aspectClassName,
          className,
        )}
      >
        <ImageOff className="h-5 w-5 text-teal/70" aria-hidden="true" />
        <span className="max-w-xs leading-relaxed">{alt}</span>
      </div>
    );
  }

  const avifSource = avifSrcSet ?? avifSrc;
  const webpSource = webpSrcSet ?? webpSrc;

  return (
    <div
      style={aspectStyle}
      className={cn('relative overflow-hidden bg-navy/5', aspectClassName, className)}
    >
      <picture className="block h-full w-full">
        {avifSource && <source srcSet={avifSource} sizes={sizes} type="image/avif" />}
        {webpSource && <source srcSet={webpSource} sizes={sizes} type="image/webp" />}
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onLoad={() => {
            setLoaded(true);
            onLoadComplete?.();
          }}
          onError={() => {
            setHasError(true);
            onLoadComplete?.();
          }}
          className={cn(
            'h-full w-full',
            fit === 'contain' ? 'object-contain' : 'object-cover',
            disableRevealTransition
              ? 'transition-transform duration-700 ease-out group-hover:scale-[1.035]'
              : cn(
                  'transition-all duration-700 ease-out group-hover:scale-[1.035]',
                  loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.02]',
                ),
            imgClassName,
          )}
        />
      </picture>
    </div>
  );
}
