import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { STUDIO_ASSETS } from '../data/assets';
import {
  MagneticButton,
  ParallaxBackgroundLayer,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';

export function FinalCTASection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#141412] py-28 text-[#F5F1E9] sm:py-36 lg:py-44"
    >
      <ParallaxBackgroundLayer targetRef={sectionRef}>
        <img
          src={STUDIO_ASSETS.finalCtaTwilightCouple.src}
          alt={STUDIO_ASSETS.finalCtaTwilightCouple.alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-65"
        />
      </ParallaxBackgroundLayer>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141412]/90 via-[#141412]/55 to-[#141412]/70"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 text-center sm:px-10 lg:px-14">
        <StaggerGroup stagger={0.11}>
          <StaggerItem>
            <p className="text-[11px] font-medium tracking-[0.24em] text-[#A58B63] uppercase">
              Begin a Conversation
            </p>
          </StaggerItem>

          <StaggerItem>
            <h2 className="mx-auto mt-5 max-w-4xl font-serif text-4xl leading-[1.04] font-light text-[#F5F1E9] sm:text-6xl lg:text-7xl">
              Let&apos;s create something{' '}
              <em className="font-normal italic text-[#E5DDD1]">worth remembering.</em>
            </h2>
          </StaggerItem>

          <StaggerItem>
            <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-[#E5DDD1]/85">
              Tell us your story. We&apos;ll take care of capturing it.
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
              <MagneticButton>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 border border-[#F5F1E9] bg-[#F5F1E9] px-8 py-4 text-xs font-medium tracking-[0.18em] whitespace-nowrap text-[#141412] uppercase transition-colors hover:bg-transparent hover:text-[#F5F1E9]"
                >
                  Start Your Story
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </MagneticButton>

              <Link
                to="/contact"
                className="inline-flex items-center border border-[#F5F1E9]/45 px-8 py-4 text-xs font-medium tracking-[0.18em] whitespace-nowrap text-[#F5F1E9] uppercase transition-colors hover:border-[#F5F1E9] hover:bg-[#F5F1E9]/10"
              >
                Contact the Studio
              </Link>
            </div>
          </StaggerItem>
        </StaggerGroup>
      </div>
    </section>
  );
}
