import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { STUDIO_ASSETS } from '../data/assets';
import { EditorialImage } from '../components/EditorialImage';
import {
  CinematicSectionHeader,
  ImageReveal,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';

export function BehindTheLensSection() {
  return (
    <section className="bg-[#ECE6DA] py-24 text-[#141412] sm:py-32">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait & Studio Scene */}
          <div className="grid grid-cols-12 items-end gap-5 lg:col-span-6">
            <div className="col-span-8">
              <ImageReveal>
                <EditorialImage
                  src={STUDIO_ASSETS.studioBehindTheLens.src}
                  alt={STUDIO_ASSETS.studioBehindTheLens.alt}
                  aspectClassName="aspect-[3/4]"
                  parallax
                  parallaxSpeed={4}
                  frame="museum"
                />
              </ImageReveal>
              <p className="mt-3 text-[11px] tracking-[0.12em] text-[#77736D] uppercase">
                Studio Loft · Medium-Format Film Prep
              </p>
            </div>
            <div className="col-span-4 pb-6">
              <ImageReveal delay={0.16}>
                <EditorialImage
                  src={STUDIO_ASSETS.journalContactSheet.src}
                  alt={STUDIO_ASSETS.journalContactSheet.alt}
                  aspectClassName="aspect-[4/5]"
                />
              </ImageReveal>
              <p className="mt-3 text-[11px] text-[#77736D]">
                Contact sheet &amp; linen monograph proofing
              </p>
            </div>
          </div>

          {/* Story & Philosophy with staggered header & paragraphs */}
          <div className="lg:col-span-6">
            <CinematicSectionHeader
              eyebrow="Behind the Lens"
              titleClassName="text-section-display mt-4 font-serif font-light text-[#141412]"
              title={
                <>
                  The people behind the <em className="italic">perspective.</em>
                </>
              }
            />

            <StaggerGroup stagger={0.1} delayChildren={0.14}>
              <StaggerItem>
                <p className="mt-7 text-base leading-[1.75] text-[#141412]/80">
                  Founded as an intimate collective of visual storytellers, AUREL STUDIO takes on
                  a deliberately limited number of commissions each year so every wedding, portrait
                  sitting, and creative campaign receives undivided artistic care.
                </p>
              </StaggerItem>

              <StaggerItem>
                <p className="mt-4 text-base leading-[1.75] text-[#141412]/80">
                  Our documentary discipline means we observe before directing—honoring honest
                  light, unpolished emotion, and architectural stillness rather than manufacturing
                  staged theatrics.
                </p>
              </StaggerItem>

              <StaggerItem>
                <p className="mt-5 text-xs tracking-[0.06em] text-[#77736D]">
                  Note: Sample studio team profiles and biographies are editable through the
                  central studio configuration.
                </p>
              </StaggerItem>

              <StaggerItem>
                <Link
                  to="/studio"
                  className="group mt-8 inline-flex items-center gap-3 border-b border-[#141412]/40 pb-2 text-xs font-medium tracking-[0.18em] text-[#141412] uppercase transition-colors hover:border-[#141412]"
                >
                  Meet the Studio
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </StaggerItem>
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
