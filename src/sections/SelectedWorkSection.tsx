import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { EditorialImage } from '../components/EditorialImage';
import {
  AnimatedContent,
  CinematicSectionHeader,
  ImageReveal,
} from '../components/MotionPrimitives';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export function SelectedWorkSection() {
  const featured = PROJECTS.filter((p) => p.featuredOnHome).slice(0, 5);
  const [first, second, third, fourth, fifth] = featured;

  return (
    <section className="border-t border-[#141412]/10 bg-[#F5F1E9] py-24 text-[#141412] sm:py-36">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Staggered Section Heading */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#141412]/12 pb-10 md:flex-row md:items-end">
          <CinematicSectionHeader
            eyebrow="Selected Portfolio"
            title={
              <>
                Selected <em className="font-normal italic">Stories</em>
              </>
            }
            description="A collection of moments, people and perspectives across five disciplines."
          />

          <AnimatedContent delay={0.18}>
            <Link
              to="/work"
              className="group inline-flex items-center gap-2.5 self-start border-b border-[#141412]/35 pb-1.5 text-xs font-medium tracking-[0.18em] whitespace-nowrap uppercase transition-colors hover:border-[#141412] md:self-end"
            >
              View All Work
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </AnimatedContent>
        </div>

        {/* Monograph Editorial Layout with Staggered Card Entrances */}
        <div className="mt-16 space-y-20 lg:space-y-32">
          {/* Row 1: 01 Weddings (delay 0) + 02 Pre-Weddings (staggered delay 0.14) */}
          <div className="grid items-start gap-12 lg:grid-cols-12">
            {first && (
              <div className="lg:col-span-5">
                <MonographProjectFrame
                  project={first}
                  aspectClassName="aspect-[3/4]"
                  delay={0}
                />
              </div>
            )}

            {second && (
              <div className="lg:col-span-6 lg:col-start-7 lg:mt-24">
                <MonographProjectFrame
                  project={second}
                  aspectClassName="aspect-[16/10]"
                  delay={0.14}
                />
              </div>
            )}
          </div>

          {/* Row 2: 03 Portraits (delay 0.04) + 04 Fashion (staggered delay 0.18) */}
          <div className="grid items-start gap-12 lg:grid-cols-12">
            {third && (
              <div className="lg:col-span-4 lg:col-start-2">
                <MonographProjectFrame
                  project={third}
                  aspectClassName="aspect-[3/4]"
                  delay={0.04}
                />
              </div>
            )}

            {fourth && (
              <div className="lg:col-span-5 lg:col-start-8 lg:-mt-16">
                <MonographProjectFrame
                  project={fourth}
                  aspectClassName="aspect-[4/5]"
                  delay={0.18}
                />
              </div>
            )}
          </div>

          {/* Row 3: 05 Commercial & Product centered asymmetrical anchor */}
          {fifth && (
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6 lg:col-start-3">
                <MonographProjectFrame
                  project={fifth}
                  aspectClassName="aspect-[3/4]"
                  delay={0.06}
                />
              </div>

              <AnimatedContent delay={0.22} className="lg:col-span-3 lg:col-start-10">
                <div className="border-t border-[#141412]/15 pt-5">
                  <p className="text-[10px] font-medium tracking-[0.2em] text-[#A58B63] uppercase">
                    Five Disciplines
                  </p>
                  <p className="mt-3 font-serif text-xl leading-relaxed font-light italic text-[#141412]/80">
                    &ldquo;Whether an intimate wedding courtyard or a quiet travertine still life,
                    light dictates everything.&rdquo;
                  </p>
                  <Link
                    to="/work"
                    className="group mt-6 inline-flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-[#141412] uppercase"
                  >
                    Enter Complete Archive
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </AnimatedContent>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function MonographProjectFrame({
  project,
  aspectClassName,
  delay = 0,
}: {
  project: (typeof PROJECTS)[number];
  aspectClassName: string;
  delay?: number;
}) {
  const reducedMotion = usePrefersReducedMotion();

  const cardInner = (
    <Link
      to={`/work/${project.slug}`}
      data-cursor="View"
      className="block focus-visible:outline-2 focus-visible:outline-[#A58B63]"
    >
      <ImageReveal delay={delay}>
        <div className="overflow-hidden">
          <EditorialImage
            src={project.coverAsset.src}
            alt={project.coverAsset.alt}
            aspectClassName={aspectClassName}
            imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            caption={project.title}
            parallax
            parallaxSpeed={4.5}
            frame="museum"
          />
        </div>
      </ImageReveal>

      <motion.div
        initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
        whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay: delay + 0.14, ease: [0.16, 1, 0.3, 1] }}
        className="mt-4 border-t border-[#141412]/12 pt-4"
      >
        <div className="flex items-center justify-between gap-4 text-[11px] font-medium tracking-[0.16em] text-[#77736D] uppercase tabular-nums">
          <div className="flex items-center gap-2.5">
            <span className="text-[#A58B63]">{project.number}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
          </div>
          <span>{project.location}</span>
        </div>

        <div className="mt-2 flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-2xl font-normal text-[#141412] transition-colors duration-300 group-hover:text-[#A58B63] sm:text-[1.85rem]">
            {project.title}
          </h3>

          <span className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-medium tracking-[0.16em] text-[#141412]/60 uppercase transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#141412]">
            View <ArrowRight className="h-3 w-3" />
          </span>
        </div>
      </motion.div>
    </Link>
  );

  if (reducedMotion) {
    return <article className="group">{cardInner}</article>;
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
      className="group"
    >
      {cardInner}
    </motion.article>
  );
}
