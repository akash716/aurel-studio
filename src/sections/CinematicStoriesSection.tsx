import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { SIGNATURE_STORIES } from '../data/projects';
import { EditorialImage } from '../components/EditorialImage';
import {
  AnimatedContent,
  CinematicSectionHeader,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export function CinematicStoriesSection() {
  const reducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const [mobileIndex, setMobileIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-72%']);
  const captionX = useTransform(scrollYProgress, [0, 1], ['0%', '-7%']);

  const scrollMobileTo = (index: number) => {
    const clamped = Math.max(0, Math.min(SIGNATURE_STORIES.length - 1, index));
    setMobileIndex(clamped);
    const track = mobileTrackRef.current;
    if (track && track.children[clamped]) {
      (track.children[clamped] as HTMLElement).scrollIntoView({
        behavior: 'smooth',
        inline: 'start',
        block: 'nearest',
      });
    }
  };

  const handleMobileScroll = () => {
    const track = mobileTrackRef.current;
    if (!track) return;
    const itemWidth = track.firstElementChild?.clientWidth || track.clientWidth;
    if (itemWidth > 0) {
      const next = Math.round(track.scrollLeft / itemWidth);
      if (next !== mobileIndex && next >= 0 && next < SIGNATURE_STORIES.length) {
        setMobileIndex(next);
      }
    }
  };

  return (
    <section
      aria-label="Signature Cinematic Stories"
      className="relative bg-[#141412] text-[#F5F1E9]"
    >
      {/* Desktop Sticky Horizontal Exhibition */}
      {!reducedMotion ? (
        <div ref={containerRef} className="relative hidden h-[270vh] lg:block">
          <div className="sticky top-0 flex h-screen flex-col justify-between overflow-hidden py-14">
            <div className="mx-auto flex w-full max-w-[1440px] items-end justify-between px-14 pt-6">
              <CinematicSectionHeader
                eyebrow="Curated Exhibition"
                titleClassName="mt-2 font-serif text-5xl font-light text-[#F5F1E9]"
                title={
                  <>
                    Every frame tells a <em className="italic">different story.</em>
                  </>
                }
              />

              <AnimatedContent delay={0.16} className="flex items-center gap-8">
                {/* Scroll scrub indicator */}
                <div className="flex items-center gap-3">
                  <span className="text-[11px] tracking-[0.18em] text-[#E5DDD1]/60 uppercase tabular-nums">
                    01 — 0{SIGNATURE_STORIES.length}
                  </span>
                  <div className="h-[1px] w-28 overflow-hidden bg-[#F5F1E9]/15">
                    <motion.div
                      style={{ scaleX: scrollYProgress }}
                      className="h-full w-full origin-left bg-[#A58B63]"
                    />
                  </div>
                </div>

                <Link
                  to="/work"
                  className="inline-flex items-center gap-2 border-b border-[#F5F1E9]/35 pb-1 text-xs tracking-[0.18em] text-[#E5DDD1] uppercase transition-colors hover:border-[#F5F1E9] hover:text-[#F5F1E9]"
                >
                  Explore All Essays <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </AnimatedContent>
            </div>

            {/* Horizontal moving gallery track */}
            <div className="my-auto overflow-visible pl-14">
              <motion.div
                style={{ x }}
                className="flex w-max items-center gap-12 pr-24 will-change-transform"
              >
                {SIGNATURE_STORIES.map((story, idx) => (
                  <motion.article
                    key={story.projectSlug}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      duration: 0.85,
                      delay: idx * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group relative w-[64vw] max-w-[920px] shrink-0"
                  >
                    <Link
                      to={`/work/${story.projectSlug}`}
                      data-cursor="Explore"
                      className="block"
                    >
                      <EditorialImage
                        src={story.asset.src}
                        alt={story.asset.alt}
                        aspectClassName="aspect-[16/9]"
                        imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        frame="museum"
                        tone="dark"
                      />

                      <motion.div
                        style={{ x: captionX }}
                        className="mt-5 flex items-baseline justify-between gap-8 border-t border-[#F5F1E9]/14 pt-4"
                      >
                        <div>
                          <div className="flex items-center gap-3 text-[11px] tracking-[0.18em] text-[#A58B63] uppercase tabular-nums">
                            <span>{story.number}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#E5DDD1]/75">{story.category}</span>
                          </div>
                          <h3 className="mt-1.5 font-serif text-3xl font-light text-[#F5F1E9]">
                            {story.title}
                          </h3>
                        </div>
                        <p className="max-w-sm text-right text-sm text-[#E5DDD1]/75">
                          {story.caption}
                        </p>
                      </motion.div>
                    </Link>
                  </motion.article>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      ) : (
        /* Reduced Motion Accessible Desktop Static Exhibition */
        <div className="hidden py-24 lg:block">
          <div className="mx-auto max-w-[1440px] px-14">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#A58B63] uppercase">
              Curated Exhibition
            </p>
            <h2 className="mt-3 font-serif text-5xl font-light">
              Every frame tells a <em className="italic">different story.</em>
            </h2>
            <div className="mt-12 grid grid-cols-2 gap-10">
              {SIGNATURE_STORIES.map((story) => (
                <Link key={story.projectSlug} to={`/work/${story.projectSlug}`} className="group">
                  <EditorialImage
                    src={story.asset.src}
                    alt={story.asset.alt}
                    aspectClassName="aspect-[16/9]"
                    frame="museum"
                    tone="dark"
                  />
                  <div className="mt-4">
                    <p className="text-xs tracking-[0.16em] text-[#A58B63] uppercase tabular-nums">
                      {story.number} · {story.category}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl">{story.title}</h3>
                    <p className="mt-1 text-sm text-[#E5DDD1]/75">{story.caption}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile & Tablet Swipeable Exhibition with staggered entrance */}
      <div className="py-20 lg:hidden">
        <div className="px-6 sm:px-10">
          <div className="flex items-end justify-between gap-4">
            <CinematicSectionHeader
              eyebrow="Curated Exhibition"
              titleClassName="mt-3 font-serif text-4xl leading-tight font-light sm:text-5xl"
              title={
                <>
                  Every frame tells a <em className="italic">different story.</em>
                </>
              }
            />

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => scrollMobileTo(mobileIndex - 1)}
                aria-label="Previous story"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#F5F1E9]/20"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollMobileTo(mobileIndex + 1)}
                aria-label="Next story"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#F5F1E9]/20"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <StaggerGroup stagger={0.09}>
          <div
            ref={mobileTrackRef}
            onScroll={handleMobileScroll}
            className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 sm:px-10"
          >
            {SIGNATURE_STORIES.map((story) => (
              <StaggerItem
                key={story.projectSlug}
                className="w-[86vw] shrink-0 snap-start sm:w-[70vw]"
              >
                <article>
                  <Link to={`/work/${story.projectSlug}`} className="block">
                    <EditorialImage
                      src={story.asset.src}
                      alt={story.asset.alt}
                      aspectClassName="aspect-[16/10]"
                      frame="gallery"
                      tone="dark"
                    />
                    <div className="mt-4 border-t border-[#F5F1E9]/14 pt-3">
                      <p className="text-[11px] tracking-[0.16em] text-[#A58B63] uppercase tabular-nums">
                        {story.number} · {story.category}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-light">{story.title}</h3>
                      <p className="mt-1.5 text-sm text-[#E5DDD1]/75">{story.caption}</p>
                    </div>
                  </Link>
                </article>
              </StaggerItem>
            ))}
          </div>
        </StaggerGroup>

        <div className="mt-6 flex items-center justify-between px-6 sm:px-10">
          <span className="text-xs tracking-[0.2em] text-[#E5DDD1]/70 tabular-nums">
            {String(mobileIndex + 1).padStart(2, '0')} /{' '}
            {String(SIGNATURE_STORIES.length).padStart(2, '0')}
          </span>
          <Link
            to="/work"
            className="text-xs tracking-[0.16em] text-[#E5DDD1] underline underline-offset-4 uppercase"
          >
            All Stories
          </Link>
        </div>
      </div>
    </section>
  );
}
