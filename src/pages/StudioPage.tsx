import { Link } from 'react-router-dom';
import { ArrowRight, Lock } from 'lucide-react';
import { studioConfig } from '../config/studioConfig';
import { STUDIO_ASSETS } from '../data/assets';
import { TEAM_MEMBERS } from '../data/team';
import { EditorialImage } from '../components/EditorialImage';
import { SEO } from '../components/SEO';
import { StudioExperienceSection } from '../sections/StudioExperienceSection';
import { FinalCTASection } from '../sections/FinalCTASection';
import { AnimatedContent, ImageReveal } from '../components/MotionPrimitives';

export function StudioPage() {
  return (
    <>
      <SEO
        title="About the Studio"
        description="Meet the editorial philosophy, creative craft, and studio collective behind AUREL STUDIO."
      />

      <div className="bg-[#F5F1E9] pt-32 text-[#141412] sm:pt-40">
        {/* Studio Intro */}
        <section className="mx-auto max-w-[1440px] px-6 pb-24 sm:px-10 lg:px-14">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <AnimatedContent className="lg:col-span-7">
              <p className="text-[11px] font-medium tracking-[0.22em] text-[#A58B63] uppercase">
                The Studio
              </p>
              <h1 className="text-section-display mt-4 font-serif font-light text-[#141412]">
                An independent house devoted to{' '}
                <em className="italic">artistic permanence.</em>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-[1.8] text-[#141412]/80 sm:text-lg">
                {studioConfig.brand.positioning} Founded with a devotion to natural light,
                measured pacing, and tactile printmaking, we collaborate with couples, designers,
                and cultural houses in India and internationally.
              </p>
            </AnimatedContent>

            <div className="lg:col-span-5">
              <ImageReveal>
                <EditorialImage
                  src={STUDIO_ASSETS.studioBehindTheLens.src}
                  alt={STUDIO_ASSETS.studioBehindTheLens.alt}
                  className="max-w-md lg:ml-auto"
                  aspectClassName="aspect-[3/4]"
                  parallax
                  parallaxSpeed={4}
                  frame="museum"
                />
              </ImageReveal>
            </div>
          </div>
        </section>

        {/* Philosophy Principles */}
        <section className="border-t border-b border-[#141412]/12 bg-[#ECE6DA] py-20">
          <div className="mx-auto grid max-w-[1440px] gap-10 px-6 sm:px-10 md:grid-cols-3 lg:px-14">
            <div>
              <span className="text-xs font-medium tracking-[0.2em] text-[#A58B63] tabular-nums">
                01
              </span>
              <h2 className="mt-3 font-serif text-2xl font-normal">Light Before Ornament</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#141412]/75">
                We shape existing daylight, architectural shadow, and candlelight rather than
                overpowering delicate atmospheres with artificial flash rigs.
              </p>
            </div>
            <div>
              <span className="text-xs font-medium tracking-[0.2em] text-[#A58B63] tabular-nums">
                02
              </span>
              <h2 className="mt-3 font-serif text-2xl font-normal">Restrained Direction</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#141412]/75">
                Gentle guidance where needed, quiet observation everywhere else—so authentic
                human expression never feels rehearsed.
              </p>
            </div>
            <div>
              <span className="text-xs font-medium tracking-[0.2em] text-[#A58B63] tabular-nums">
                03
              </span>
              <h2 className="mt-3 font-serif text-2xl font-normal">Archival Finishing</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#141412]/75">
                Every gallery is sequenced like an exhibition catalog, calibrated for natural skin
                and fabric tones that endure decades from now.
              </p>
            </div>
          </div>
        </section>

        {/* Team Section — Clearly labeled sample roster */}
        <section className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-4 border-b border-[#141412]/12 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.22em] text-[#A58B63] uppercase">
                Collective
              </p>
              <h2 className="mt-2 font-serif text-4xl font-light sm:text-5xl">
                Behind the Perspective
              </h2>
            </div>
            {studioConfig.sampleContentNotice.teamIsSample && (
              <p className="text-xs text-[#77736D]">
                Sample studio profiles below — update names &amp; bios in{' '}
                <code className="text-[#141412]">src/data/team.ts</code>
              </p>
            )}
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {TEAM_MEMBERS.map((member) => (
              <article key={member.id} className="group">
                <ImageReveal>
                  <EditorialImage
                    src={member.asset.src}
                    alt={member.asset.alt}
                    aspectClassName="aspect-[3/4]"
                    imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </ImageReveal>
                <div className="mt-5 border-t border-[#141412]/12 pt-4">
                  <h3 className="font-serif text-2xl font-normal">{member.name}</h3>
                  <p className="mt-1 text-xs font-medium tracking-[0.14em] text-[#A58B63] uppercase">
                    {member.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#77736D]">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <StudioExperienceSection />

        {/* Future Client Archive Architecture Note */}
        <section className="border-t border-[#141412]/12 bg-[#ECE6DA] py-16">
          <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-6 sm:px-10 md:flex-row md:items-center lg:px-14">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-[#77736D] uppercase">
                <Lock className="h-3.5 w-3.5 text-[#A58B63]" strokeWidth={1.5} />
                <span>Private Client Galleries</span>
              </div>
              <p className="mt-2 font-serif text-2xl font-light text-[#141412]">
                Client gallery portal integration ready for future deployment.
              </p>
              <p className="mt-1.5 text-sm text-[#77736D]">
                When an authenticated gallery provider (Pic-Time, Pixieset, or server-side vault)
                is linked in <code className="text-[#141412]">studioConfig</code>, commissioned
                clients can access downloads, favorites, and fine-art print ordering directly.
              </p>
            </div>

            {studioConfig.integrations.clientGalleryPortalUrl ? (
              <a
                href={studioConfig.integrations.clientGalleryPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#141412] px-6 py-3 text-xs font-medium tracking-[0.16em] uppercase hover:bg-[#141412] hover:text-[#F5F1E9]"
              >
                Open Client Vault <ArrowRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 border border-[#141412]/30 px-6 py-3 text-xs font-medium tracking-[0.16em] whitespace-nowrap uppercase hover:border-[#141412]"
              >
                Request Gallery Access <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </section>
      </div>

      <FinalCTASection />
    </>
  );
}
