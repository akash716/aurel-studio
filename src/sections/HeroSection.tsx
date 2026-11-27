import { useEffect, useState, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { STUDIO_ASSETS } from '../data/assets';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { HeroParallaxLayer, MagneticButton } from '../components/MotionPrimitives';

const HERO_SLIDES = [
  {
    id: 'indian-wedding',
    asset: STUDIO_ASSETS.heroIndianWedding,
    label: '01 · Heritage Weddings',
    caption: 'Udaipur Palace Courtyard · Golden Hour Ceremony',
    objectPosition: '50% 25%',
  },
  {
    id: 'editorial-portrait',
    asset: STUDIO_ASSETS.heroEditorialPortrait,
    label: '02 · Fine-Art Portraiture',
    caption: 'Chiaroscuro Linen Study · Natural Window Light',
    objectPosition: '52% 20%',
  },
  {
    id: 'fashion-campaign',
    asset: STUDIO_ASSETS.heroFashionCampaign,
    label: '03 · Fashion & Editorial',
    caption: 'Travertine Architectural Colonnade · Twilight Campaign',
    objectPosition: '50% 28%',
  },
];

export function HeroSection() {
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (reducedMotion || isPaused) return;
    const timer = setInterval(nextSlide, 7500);
    return () => clearInterval(timer);
  }, [reducedMotion, isPaused, nextSlide]);

  const current = HERO_SLIDES[activeIndex];

  return (
    <section
      ref={sectionRef}
      aria-label="Featured Photography"
      className="relative flex min-h-[92vh] w-full flex-col justify-end overflow-hidden bg-[#141412] text-[#F5F1E9] lg:h-[100svh]"
    >
      {/* Background photographic slides with scroll-linked vertical parallax, curtain reveal & scale */}
      <HeroParallaxLayer targetRef={sectionRef}>
        <AnimatePresence mode="sync">
          <motion.div
            key={current.id}
            initial={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: 0.25, scale: 1.06, clipPath: 'inset(0% 0% 8% 0%)' }
            }
            animate={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }
            }
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <img
              src={current.asset.src}
              alt={current.asset.alt}
              fetchPriority="high"
              decoding="sync"
              referrerPolicy="no-referrer"
              style={{ objectPosition: current.objectPosition }}
              className="h-full w-full object-cover"
            />
          </motion.div>
        </AnimatePresence>
      </HeroParallaxLayer>

      {/* Dual-directional contrast scrim preserving face highlights while anchoring foreground type */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141412]/90 via-[#141412]/32 to-[#141412]/48"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#141412]/55 via-transparent to-transparent"
      />

      {/* Subtle film grain texture */}
      <div aria-hidden="true" className="film-grain-dark pointer-events-none absolute inset-0" />

      {/* Architectural large-format viewfinder frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 z-[5] border border-[#F5F1E9]/12 sm:inset-6"
      >
        <span className="absolute -top-[1px] -left-[1px] h-4 w-4 border-t border-l border-[#A58B63]/65" />
        <span className="absolute -top-[1px] -right-[1px] h-4 w-4 border-t border-r border-[#A58B63]/65" />
        <span className="absolute -bottom-[1px] -left-[1px] h-4 w-4 border-b border-l border-[#A58B63]/65" />
        <span className="absolute -right-[1px] -bottom-[1px] h-4 w-4 border-r border-b border-[#A58B63]/65" />
      </div>

      {/* Foreground editorial content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pt-32 pb-10 sm:px-10 sm:pb-14 lg:px-14 lg:pb-16">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.p
              key={`label-${current.id}`}
              initial={reducedMotion ? undefined : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="mb-5 text-[11px] font-medium tracking-[0.24em] text-[#E5DDD1]/85 uppercase"
            >
              {current.label}
            </motion.p>

            {/* Masked line-by-line display typography */}
            <h1 className="text-hero-display font-serif font-light text-[#F5F1E9]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={reducedMotion ? undefined : { y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  Some moments deserve
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={reducedMotion ? undefined : { y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  to <em className="font-normal italic text-[#E5DDD1]">live forever.</em>
                </motion.span>
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-relaxed text-[#E5DDD1]/90 sm:text-base">
              An independent photography studio capturing people, stories and brands through an
              artistic lens.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-7">
              <MagneticButton>
                <Link
                  to="/work"
                  className="group inline-flex items-center gap-3 border border-[#F5F1E9] bg-[#F5F1E9] px-7 py-3.5 text-xs font-medium tracking-[0.16em] whitespace-nowrap text-[#141412] uppercase transition-colors hover:bg-transparent hover:text-[#F5F1E9]"
                >
                  Explore Our Work
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </MagneticButton>

              <Link
                to="/contact"
                className="border-b border-[#F5F1E9]/50 pb-1.5 text-xs font-medium tracking-[0.18em] whitespace-nowrap text-[#F5F1E9] uppercase transition-colors hover:border-[#F5F1E9]"
              >
                Book a Session
              </Link>
            </div>
          </div>

          {/* Slide controls, direct chapter selector & counter */}
          <div className="flex flex-col items-start justify-between gap-5 border-t border-[#F5F1E9]/15 pt-5 lg:col-span-4 lg:items-end lg:border-t-0 lg:pt-0">
            <p className="text-xs tracking-[0.06em] text-[#E5DDD1]/80 lg:text-right">
              {current.caption}
            </p>

            {/* Quick slide dots/indices */}
            <div className="flex items-center gap-4">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View hero slide ${idx + 1}: ${slide.label}`}
                  className={`group flex flex-col items-center gap-1.5 py-1 text-[10px] tracking-[0.18em] tabular-nums transition-colors ${
                    idx === activeIndex
                      ? 'text-[#F5F1E9]'
                      : 'text-[#E5DDD1]/45 hover:text-[#E5DDD1]'
                  }`}
                >
                  <span>{String(idx + 1).padStart(2, '0')}</span>
                  <span
                    className={`h-[1px] transition-all duration-500 ${
                      idx === activeIndex ? 'w-7 bg-[#A58B63]' : 'w-3 bg-[#F5F1E9]/20'
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <span className="mr-2 text-xs font-medium tracking-[0.2em] text-[#F5F1E9] tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(HERO_SLIDES.length).padStart(2, '0')}
              </span>

              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous hero photograph"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#F5F1E9]/25 text-[#F5F1E9] transition-colors hover:border-[#F5F1E9] hover:bg-[#F5F1E9] hover:text-[#141412]"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              </button>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next hero photograph"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#F5F1E9]/25 text-[#F5F1E9] transition-colors hover:border-[#F5F1E9] hover:bg-[#F5F1E9] hover:text-[#141412]"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </button>

              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                className="inline-flex h-11 w-11 items-center justify-center border border-[#F5F1E9]/25 text-[#F5F1E9] transition-colors hover:border-[#F5F1E9] hover:bg-[#F5F1E9] hover:text-[#141412]"
              >
                {isPaused ? (
                  <Play className="h-3.5 w-3.5" strokeWidth={1.5} />
                ) : (
                  <Pause className="h-3.5 w-3.5" strokeWidth={1.5} />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="mt-10 hidden items-center gap-3 text-[10px] tracking-[0.24em] text-[#E5DDD1]/60 uppercase lg:flex">
          <span className="h-[1px] w-8 bg-[#A58B63]" />
          <span>Scroll to enter the studio</span>
        </div>
      </div>
    </section>
  );
}
