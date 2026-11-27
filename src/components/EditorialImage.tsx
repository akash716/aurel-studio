import { ReactNode, RefObject, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Aperture } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export type EditorialFrameVariant = 'museum' | 'gallery' | 'contact' | 'none';
export type EditorialSurfaceTone = 'light' | 'dark';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClassName?: string;
  priority?: boolean;
  caption?: string;
  sizes?: string;
  parallax?: boolean;
  parallaxSpeed?: number;
  frame?: EditorialFrameVariant;
  tone?: EditorialSurfaceTone;
}

const FRAME_SHELL_STYLES: Record<
  Exclude<EditorialFrameVariant, 'none'>,
  Record<EditorialSurfaceTone, string>
> = {
  museum: {
    light:
      'border border-[#141412]/18 bg-[#FAF7F2] p-3 sm:p-4 shadow-[0_18px_42px_-26px_rgba(20,20,18,0.28)] transition-[border-color,box-shadow] duration-500 group-hover:border-[#A58B63]/80 group-hover:shadow-[0_24px_48px_-24px_rgba(20,20,18,0.34)]',
    dark:
      'border border-[#F5F1E9]/18 bg-[#1B1A17] p-3 sm:p-4 shadow-[0_24px_54px_-24px_rgba(0,0,0,0.75)] transition-colors duration-500 group-hover:border-[#A58B63]/80',
  },
  gallery: {
    light:
      'border border-[#141412]/16 bg-[#FAF7F2] p-2.5 sm:p-3 shadow-[0_14px_34px_-24px_rgba(20,20,18,0.22)] transition-[border-color,box-shadow] duration-500 group-hover:border-[#A58B63]/75',
    dark:
      'border border-[#F5F1E9]/16 bg-[#1B1A17] p-2.5 sm:p-3 shadow-[0_20px_44px_-24px_rgba(0,0,0,0.65)] transition-colors duration-500 group-hover:border-[#A58B63]/75',
  },
  contact: {
    light:
      'border border-[#141412]/16 bg-[#FAF7F2] p-1.5 sm:p-2 transition-colors duration-300 group-hover:border-[#A58B63]/80',
    dark:
      'border border-[#F5F1E9]/15 bg-[#1B1A17] p-1.5 sm:p-2 transition-colors duration-300 group-hover:border-[#A58B63]/75',
  },
};

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspectClassName = '',
  priority = false,
  caption,
  sizes = '(max-width: 768px) 100vw, 50vw',
  parallax = false,
  parallaxSpeed = 4.5,
  frame = 'gallery',
  tone = 'light',
}: EditorialImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const imageNode = errored ? (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#1F1E1B] px-6 text-center text-[#F5F1E9]/80">
      <Aperture className="h-6 w-6 text-[#A58B63]" strokeWidth={1.25} />
      <p className="font-serif text-lg italic">{caption || alt}</p>
    </div>
  ) : (
    <img
      src={src}
      alt={alt}
      sizes={sizes}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => setErrored(true)}
      className={`h-full w-full object-cover transition-opacity duration-700 ${
        loaded ? 'opacity-100' : 'opacity-0'
      } ${imgClassName}`}
    />
  );

  const innerAperture = (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${
        tone === 'dark' ? 'bg-[#1F1E1B]' : 'bg-[#E5DDD1]'
      } ${aspectClassName} ${frame === 'none' ? className : ''}`}
    >
      {!loaded && !errored && (
        <div
          aria-hidden="true"
          className={
            tone === 'dark'
              ? 'absolute inset-0 animate-pulse bg-gradient-to-br from-[#1B1A17] via-[#25231F] to-[#141412]'
              : 'absolute inset-0 animate-pulse bg-gradient-to-br from-[#E5DDD1] via-[#EDE6DA] to-[#DFD5C7]'
          }
        />
      )}

      {parallax && !reducedMotion && !errored ? (
        <ParallaxImageMotion targetRef={containerRef} speed={parallaxSpeed}>
          {imageNode}
        </ParallaxImageMotion>
      ) : (
        imageNode
      )}

      {frame !== 'none' && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-10 ring-1 ring-inset ${
            tone === 'dark' ? 'ring-[#F5F1E9]/14' : 'ring-[#141412]/14'
          }`}
        />
      )}
    </div>
  );

  if (frame === 'none') {
    return innerAperture;
  }

  return (
    <div className={`relative ${FRAME_SHELL_STYLES[frame][tone]} ${className}`}>
      {frame === 'museum' && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-[1px] -left-[1px] h-3 w-3 border-t border-l border-[#A58B63]/70 transition-colors duration-500 group-hover:border-[#A58B63]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-[1px] -right-[1px] h-3 w-3 border-t border-r border-[#A58B63]/70 transition-colors duration-500 group-hover:border-[#A58B63]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[1px] -left-[1px] h-3 w-3 border-b border-l border-[#A58B63]/70 transition-colors duration-500 group-hover:border-[#A58B63]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-[1px] -bottom-[1px] h-3 w-3 border-r border-b border-[#A58B63]/70 transition-colors duration-500 group-hover:border-[#A58B63]"
          />
        </>
      )}
      {innerAperture}
    </div>
  );
}

function ParallaxImageMotion({
  targetRef,
  speed,
  children,
}: {
  targetRef: RefObject<HTMLDivElement | null>;
  speed: number;
  children: ReactNode;
}) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${speed}%`, `${speed}%`]);

  return (
    <motion.div
      style={{ y, scale: 1.12 }}
      className="absolute inset-0 will-change-transform"
    >
      {children}
    </motion.div>
  );
}
