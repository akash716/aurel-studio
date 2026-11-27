import { STUDIO_EXPERIENCE_STEPS } from '../data/team';
import { STUDIO_ASSETS } from '../data/assets';
import { EditorialImage } from '../components/EditorialImage';
import {
  CinematicSectionHeader,
  ImageReveal,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';

export function StudioExperienceSection() {
  return (
    <section className="bg-[#F5F1E9] py-24 text-[#141412] sm:py-32">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <CinematicSectionHeader
              eyebrow="The Process"
              title={
                <>
                  The Studio <em className="italic">Experience</em>
                </>
              }
              description="Every commission follows an unhurried four-stage rhythm designed around clarity, trust, and creative calm."
              descriptionClassName="mt-5 max-w-sm text-sm leading-relaxed text-[#77736D]"
            />

            <ImageReveal delay={0.14} className="mt-10 hidden lg:block">
              <EditorialImage
                src={STUDIO_ASSETS.commercialSkincareCeramic.src}
                alt="Curated natural light still life on limestone plinth inside the studio"
                className="max-w-[300px]"
                aspectClassName="aspect-square"
                frame="gallery"
              />
            </ImageReveal>
          </div>

          <div className="lg:col-span-8">
            <StaggerGroup stagger={0.09}>
              <ol className="divide-y divide-[#141412]/12 border-t border-b border-[#141412]/12">
                {STUDIO_EXPERIENCE_STEPS.map((step) => (
                  <li key={step.number}>
                    <StaggerItem className="grid gap-4 py-8 sm:grid-cols-12 sm:items-baseline sm:gap-8 sm:py-10">
                      <span className="text-xs font-medium tracking-[0.2em] text-[#A58B63] tabular-nums sm:col-span-2">
                        {step.number}
                      </span>

                      <div className="sm:col-span-4">
                        <h3 className="font-serif text-2xl font-normal text-[#141412] sm:text-3xl">
                          {step.title}
                        </h3>
                      </div>

                      <div className="sm:col-span-6">
                        <p className="text-sm leading-relaxed text-[#141412]/80 sm:text-base">
                          {step.description}
                        </p>
                        <p className="mt-2.5 text-xs tracking-[0.06em] text-[#77736D]">
                          {step.detail}
                        </p>
                      </div>
                    </StaggerItem>
                  </li>
                ))}
              </ol>
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
