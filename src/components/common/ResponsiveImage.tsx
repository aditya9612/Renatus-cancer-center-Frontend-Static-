import { ImageOff } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { IMAGE_MANIFEST } from '@/data/imageManifest';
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
 * Progressive AVIF/WebP image renderer using IMAGE_MANIFEST dimensions and
 * responsive srcSets to prevent CLS, with gentle GPU-accelerated load reveal.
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
  sizes = '(min-width: 1024px) 50vw, 100vw',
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

  const manifestEntry = IMAGE_MANIFEST[src];
  const resolvedWidth = width ?? manifestEntry?.width;
  const resolvedHeight = height ?? manifestEntry?.height;
  const resolvedAvif = avifSrcSet ?? avifSrc ?? manifestEntry?.avifSrcSet ?? manifestEntry?.avifSrc;
  const resolvedWebp = webpSrcSet ?? webpSrc ?? manifestEntry?.webpSrcSet ?? manifestEntry?.webpSrc;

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
    naturalAspect && resolvedWidth && resolvedHeight && !aspectClassName
      ? { aspectRatio: `${resolvedWidth} / ${resolvedHeight}` }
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
        <ImageOff className="h-5 w-5 text-teal-dark" aria-hidden="true" />
        <span className="max-w-xs leading-relaxed">{alt}</span>
      </div>
    );
  }

  return (
    <div
      style={aspectStyle}
      className={cn('relative overflow-hidden bg-soft-neutral', aspectClassName, className)}
    >
      <picture className="block h-full w-full">
        {resolvedAvif && <source srcSet={resolvedAvif} sizes={sizes} type="image/avif" />}
        {resolvedWebp && <source srcSet={resolvedWebp} sizes={sizes} type="image/webp" />}
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={resolvedWidth}
          height={resolvedHeight}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : undefined}
          onLoad={() => {
            setLoaded(true);
            onLoadComplete?.();
          }}
          onError={() => {
            setHasError(true);
            onLoadComplete?.();
          }}
          className={cn(
            'h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
            fit === 'contain' ? 'object-contain' : 'object-cover',
            disableRevealTransition
              ? 'group-hover:scale-[1.03]'
              : cn(
                  'transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]',
                  loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.015]',
                ),
            imgClassName,
          )}
        />
      </picture>
    </div>
  );
}
