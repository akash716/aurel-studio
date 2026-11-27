import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { STUDIO_ASSETS } from '../data/assets';
import { EditorialImage } from '../components/EditorialImage';
import {
  CinematicSectionHeader,
  ImageReveal,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export function StudioIntroSection() {
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const primaryY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const secondaryY = useTransform(scrollYProgress, [0, 1], [48, -40]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F5F1E9] py-24 text-[#141412] sm:py-32 lg:py-44"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left asymmetric statement column with staggered header & prose */}
          <div className="lg:col-span-6 lg:pr-10">
            <CinematicSectionHeader
              eyebrow="The Art of Seeing"
              titleClassName="text-section-display mt-6 font-serif font-light text-[#141412]"
              title={
                <>
                  We don&apos;t just take photographs.{' '}
                  <span className="block sm:mt-1">
                    We preserve the way life{' '}
                    <em className="font-normal italic text-[#77736D]">feels.</em>
                  </span>
                </>
              }
            />

            <StaggerGroup stagger={0.1} delayChildren={0.14} className="mt-10 max-w-md lg:mt-20 lg:ml-16">
              <StaggerItem>
                <div className="h-[1px] w-14 bg-[#141412]/25" />
              </StaggerItem>

              <StaggerItem>
                <p className="mt-6 text-base leading-[1.8] text-[#141412]/80">
                  Rooted in documentary honesty and editorial restraint, AUREL STUDIO approaches
                  every wedding, portrait sitting, and brand campaign with patience and reverence
                  for natural light. We look for the quiet gesture after the laughter fades—the
                  texture of heirloom silk, the stillness of sandstone at dusk, the unguarded
                  breath that makes a moment unmistakably yours.
                </p>
              </StaggerItem>

              <StaggerItem>
                <Link
                  to="/studio"
                  className="group mt-9 inline-flex items-center gap-3 border-b border-[#141412]/40 pb-2 text-xs font-medium tracking-[0.18em] text-[#141412] uppercase transition-colors hover:border-[#141412]"
                >
                  Discover Our Studio
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </StaggerItem>
            </StaggerGroup>
          </div>

          {/* Right scroll-linked dual photography composition */}
          <div className="relative grid grid-cols-12 items-end gap-5 lg:col-span-6">
            <motion.div
              style={reducedMotion ? undefined : { y: primaryY }}
              className="col-span-8 sm:col-span-7"
            >
              <ImageReveal>
                <EditorialImage
                  src={STUDIO_ASSETS.portraitWarmEditorial.src}
                  alt={STUDIO_ASSETS.portraitWarmEditorial.alt}
                  aspectClassName="aspect-[3/4]"
                  caption={STUDIO_ASSETS.portraitWarmEditorial.caption}
                  frame="museum"
                />
              </ImageReveal>
              <p className="mt-3 text-[11px] tracking-[0.14em] text-[#77736D] uppercase">
                01 · Natural Light Sitting, Mumbai
              </p>
            </motion.div>

            <motion.div
              style={reducedMotion ? undefined : { y: secondaryY }}
              className="col-span-4 -ml-5 pb-6 sm:col-span-5 sm:ml-0 sm:pb-10"
            >
              <ImageReveal delay={0.16}>
                <EditorialImage
                  src={STUDIO_ASSETS.weddingBridalDetail.src}
                  alt={STUDIO_ASSETS.weddingBridalDetail.alt}
                  aspectClassName="aspect-[3/4]"
                  caption={STUDIO_ASSETS.weddingBridalDetail.caption}
                  frame="gallery"
                />
              </ImageReveal>
              <p className="mt-3 text-[11px] leading-snug text-[#77736D]">
                Silk veil &amp; heirloom kundan detail
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
