import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Maximize2 } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { EditorialImage } from '../components/EditorialImage';
import { Lightbox, LightboxSlide } from '../components/Lightbox';
import { SEO } from '../components/SEO';
import {
  AnimatedContent,
  HeroParallaxLayer,
  ImageReveal,
} from '../components/MotionPrimitives';
import { NotFoundPage } from './NotFoundPage';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const heroRef = useRef<HTMLElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setLightboxIndex(null);
  }, [slug]);

  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : null;

  const lightboxSlides: LightboxSlide[] = useMemo(() => {
    if (!project) return [];
    return project.gallery.map((g) => ({
      src: g.asset.src,
      alt: g.asset.alt,
      caption: g.caption,
    }));
  }, [project]);

  if (!project) {
    return <NotFoundPage />;
  }

  const prevProject =
    PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  // Group split pairs sequentially while keeping full/centered frames standalone
  const renderRows = () => {
    const nodes: React.ReactNode[] = [];
    let i = 0;

    while (i < project.gallery.length) {
      const current = project.gallery[i];
      const next = project.gallery[i + 1];

      if (
        current.layout === 'split-pair-left' &&
        next &&
        next.layout === 'split-pair-right'
      ) {
        const leftIdx = i;
        const rightIdx = i + 1;
        nodes.push(
          <div key={`pair-${i}`} className="grid gap-8 md:grid-cols-12 md:items-start">
            <div className="md:col-span-6">
              <GalleryFrameButton
                src={current.asset.src}
                alt={current.asset.alt}
                caption={current.caption}
                aspectClassName={
                  current.asset.orientation === 'landscape' ? 'aspect-[4/3]' : 'aspect-[3/4]'
                }
                onOpen={() => setLightboxIndex(leftIdx)}
              />
            </div>
            <div className="md:col-span-6 md:mt-16">
              <GalleryFrameButton
                src={next.asset.src}
                alt={next.asset.alt}
                caption={next.caption}
                aspectClassName={
                  next.asset.orientation === 'landscape' ? 'aspect-[4/3]' : 'aspect-[3/4]'
                }
                onOpen={() => setLightboxIndex(rightIdx)}
              />
            </div>
          </div>
        );
        i += 2;
      } else if (current.layout === 'centered') {
        const idx = i;
        nodes.push(
          <div key={`centered-${i}`} className="mx-auto max-w-4xl">
            <GalleryFrameButton
              src={current.asset.src}
              alt={current.asset.alt}
              caption={current.caption}
              aspectClassName="aspect-[16/10]"
              onOpen={() => setLightboxIndex(idx)}
            />
          </div>
        );
        i += 1;
      } else {
        const idx = i;
        nodes.push(
          <div key={`full-${i}`}>
            <GalleryFrameButton
              src={current.asset.src}
              alt={current.asset.alt}
              caption={current.caption}
              aspectClassName="aspect-[16/9]"
              onOpen={() => setLightboxIndex(idx)}
            />
          </div>
        );
        i += 1;
      }
    }

    return nodes;
  };

  return (
    <>
      <SEO
        title={project.title}
        description={project.intro}
        image={project.coverAsset.src}
      />

      <article className="bg-[#F5F1E9] text-[#141412]">
        {/* Full-Width Cover Hero */}
        <header
          ref={heroRef}
          className="relative flex min-h-[75vh] items-end overflow-hidden bg-[#141412] pt-28 pb-14 text-[#F5F1E9] sm:min-h-[82vh] sm:pb-20"
        >
          <HeroParallaxLayer targetRef={heroRef}>
            <img
              src={project.coverAsset.src}
              alt={project.coverAsset.alt}
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
          </HeroParallaxLayer>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141412]/90 via-[#141412]/40 to-[#141412]/45"
          />

          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
            <Link
              to="/work"
              className="mb-6 inline-flex items-center gap-2 text-xs tracking-[0.18em] text-[#E5DDD1]/80 uppercase transition-colors hover:text-[#F5F1E9]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Work
            </Link>

            <div className="flex items-center gap-3 text-xs tracking-[0.2em] text-[#A58B63] uppercase tabular-nums">
              <span>{project.number}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#E5DDD1]/85">{project.location}</span>
            </div>

            <h1 className="text-section-display mt-3 max-w-4xl font-serif font-light text-[#F5F1E9]">
              {project.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-[#E5DDD1]/90 sm:text-lg">
              {project.subtitle}
            </p>
          </div>
        </header>

        {/* Creative Introduction & Project Metadata */}
        <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 sm:py-24 lg:px-14">
          <div className="grid gap-12 border-b border-[#141412]/12 pb-16 lg:grid-cols-12">
            <AnimatedContent className="lg:col-span-7">
              <p className="font-serif text-2xl leading-[1.4] font-light text-[#141412] sm:text-3xl">
                {project.intro}
              </p>
              <div className="mt-6 space-y-4 text-base leading-[1.75] text-[#141412]/80">
                {project.story.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </AnimatedContent>

            <div className="lg:col-span-5 lg:pl-10">
              <dl className="divide-y divide-[#141412]/12 border-t border-b border-[#141412]/12">
                {project.credits.map((credit) => (
                  <div key={credit.label} className="flex items-baseline justify-between py-4">
                    <dt className="text-xs font-medium tracking-[0.16em] text-[#77736D] uppercase">
                      {credit.label}
                    </dt>
                    <dd className="text-right text-sm text-[#141412]">{credit.value}</dd>
                  </div>
                ))}
              </dl>

              <Link
                to={`/contact?service=${project.categorySlug}`}
                className="mt-8 inline-flex w-full items-center justify-center gap-2 border border-[#141412] bg-[#141412] px-6 py-4 text-xs font-medium tracking-[0.18em] text-[#F5F1E9] uppercase transition-colors hover:bg-transparent hover:text-[#141412]"
              >
                Inquire About Similar Commission <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Alternating Full-Width & Split Editorial Gallery */}
          <div className="mt-16 space-y-16 sm:mt-24 sm:space-y-24">{renderRows()}</div>
        </section>

        {/* Previous / Next Project Navigation */}
        <nav
          aria-label="Adjacent Stories"
          className="border-t border-[#141412]/12 bg-[#ECE6DA] py-16 text-[#141412]"
        >
          <div className="mx-auto grid max-w-[1440px] gap-8 px-6 sm:grid-cols-2 sm:px-10 lg:px-14">
            <Link
              to={`/work/${prevProject.slug}`}
              className="group flex flex-col justify-between border border-[#141412]/12 bg-[#F5F1E9] p-7 transition-colors hover:border-[#141412]"
            >
              <span className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] text-[#77736D] uppercase">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />{' '}
                Previous Story
              </span>
              <p className="mt-4 font-serif text-2xl font-normal text-[#141412] sm:text-3xl">
                {prevProject.title}
              </p>
              <span className="mt-2 text-xs text-[#77736D]">{prevProject.category}</span>
            </Link>

            <Link
              to={`/work/${nextProject.slug}`}
              className="group flex flex-col justify-between border border-[#141412]/12 bg-[#F5F1E9] p-7 text-right transition-colors hover:border-[#141412]"
            >
              <span className="inline-flex items-center justify-end gap-2 text-[11px] font-medium tracking-[0.18em] text-[#77736D] uppercase">
                Next Story{' '}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
              <p className="mt-4 font-serif text-2xl font-normal text-[#141412] sm:text-3xl">
                {nextProject.title}
              </p>
              <span className="mt-2 text-xs text-[#77736D]">{nextProject.category}</span>
            </Link>
          </div>
        </nav>
      </article>

      <Lightbox
        slides={lightboxSlides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}

function GalleryFrameButton({
  src,
  alt,
  caption,
  aspectClassName,
  onOpen,
}: {
  src: string;
  alt: string;
  caption: string;
  aspectClassName: string;
  onOpen: () => void;
}) {
  return (
    <figure className="group">
      <button
        type="button"
        onClick={onOpen}
        data-cursor="Zoom"
        aria-label={`View fullscreen: ${caption}`}
        className="relative block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-[#A58B63]"
      >
        <ImageReveal>
          <EditorialImage
            src={src}
            alt={alt}
            aspectClassName={aspectClassName}
            imgClassName="transition-transform duration-700 group-hover:scale-[1.02]"
            parallax
            parallaxSpeed={4.5}
            frame="museum"
          />
        </ImageReveal>
        <span
          aria-hidden="true"
          className="absolute right-6 bottom-6 z-20 inline-flex h-10 w-10 items-center justify-center border border-[#F5F1E9]/35 bg-[#141412]/75 text-[#F5F1E9] opacity-90 backdrop-blur-sm transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100"
        >
          <Maximize2 className="h-4 w-4" strokeWidth={1.5} />
        </span>
      </button>
      <figcaption className="mt-3 text-xs tracking-[0.04em] text-[#77736D]">{caption}</figcaption>
    </figure>
  );
}
