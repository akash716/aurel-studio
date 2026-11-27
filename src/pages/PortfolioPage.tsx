import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Maximize2 } from 'lucide-react';
import { CATEGORIES, CategorySlug, PROJECTS } from '../data/projects';
import { EditorialImage } from '../components/EditorialImage';
import { Lightbox, LightboxSlide } from '../components/Lightbox';
import { SEO } from '../components/SEO';
import { FinalCTASection } from '../sections/FinalCTASection';

interface PortfolioPageProps {
  initialCategory?: CategorySlug | 'all';
}

export function PortfolioPage({ initialCategory = 'all' }: PortfolioPageProps) {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | 'all'>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const activeMeta = useMemo(
    () => CATEGORIES.find((c) => c.slug === selectedCategory),
    [selectedCategory]
  );

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCat =
        selectedCategory === 'all' || project.categorySlug === selectedCategory;
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.location.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.subtitle.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const lightboxSlides: LightboxSlide[] = useMemo(
    () =>
      filteredProjects.map((project) => ({
        src: project.coverAsset.src,
        alt: project.coverAsset.alt,
        caption: `${project.number} · ${project.title} (${project.location})`,
      })),
    [filteredProjects]
  );

  const handleSelectCategory = (slug: CategorySlug | 'all') => {
    setSelectedCategory(slug);
    if (slug === 'all') {
      navigate('/work');
    } else {
      const route = CATEGORIES.find((c) => c.slug === slug)?.route;
      if (route) navigate(route);
    }
  };

  return (
    <>
      <SEO
        title={activeMeta ? `${activeMeta.label} Portfolio` : 'Selected Work & Portfolio'}
        description={
          activeMeta
            ? activeMeta.description
            : 'Explore curated luxury wedding, pre-wedding, portrait, fashion editorial, and commercial photography stories by AUREL STUDIO.'
        }
      />

      <div className="bg-[#F5F1E9] pt-32 pb-24 text-[#141412] sm:pt-40">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          {/* Header */}
          <div className="max-w-4xl">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#A58B63] uppercase">
              {activeMeta ? `Discipline · ${activeMeta.label}` : 'Complete Archive'}
            </p>
            <h1 className="text-section-display mt-4 font-serif font-light text-[#141412]">
              {activeMeta ? (
                activeMeta.headline
              ) : (
                <>
                  Curated visual stories across <em className="italic">five disciplines.</em>
                </>
              )}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#77736D]">
              {activeMeta
                ? activeMeta.description
                : 'Every series below represents a curated sample visual essay—composed with natural light sensitivity, documentary honesty, and archival tonal balance.'}
            </p>
          </div>

          {/* Editorial Underline Filter Bar & Hairline Search */}
          <div className="mt-12 flex flex-col justify-between gap-6 border-t border-b border-[#141412]/12 py-4 lg:flex-row lg:items-center">
            <div
              role="tablist"
              aria-label="Filter portfolio by category"
              className="flex flex-wrap items-center gap-x-6 gap-y-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'all'}
                onClick={() => handleSelectCategory('all')}
                className={`relative py-2 text-xs font-medium tracking-[0.14em] whitespace-nowrap uppercase transition-colors ${
                  selectedCategory === 'all'
                    ? 'text-[#141412]'
                    : 'text-[#77736D] hover:text-[#141412]'
                }`}
              >
                All Stories
                <span
                  className={`absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#141412] transition-transform duration-300 ${
                    selectedCategory === 'all' ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>

              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.slug;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectCategory(cat.slug)}
                    className={`relative py-2 text-xs font-medium tracking-[0.14em] whitespace-nowrap uppercase transition-colors ${
                      active ? 'text-[#141412]' : 'text-[#77736D] hover:text-[#141412]'
                    }`}
                  >
                    {cat.label}
                    <span
                      className={`absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#141412] transition-transform duration-300 ${
                        active ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="w-full lg:w-60">
              <label htmlFor="portfolio-search" className="sr-only">
                Filter stories by keyword or location
              </label>
              <input
                id="portfolio-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by title or city..."
                className="w-full border-b border-[#141412]/25 bg-transparent py-2 text-xs text-[#141412] placeholder:text-[#77736D] focus:border-[#141412] focus:outline-none"
              />
            </div>
          </div>

          {/* Gallery Grid or Empty State */}
          {filteredProjects.length === 0 ? (
            <div className="my-20 border-t border-b border-[#141412]/12 py-20 text-center">
              <p className="font-serif text-3xl font-light text-[#141412]">
                No stories match that selection.
              </p>
              <p className="mx-auto mt-3 max-w-md text-sm text-[#77736D]">
                Try clearing your keyword filter or returning to the full five-discipline archive.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  handleSelectCategory('all');
                }}
                className="mt-7 border border-[#141412] px-6 py-3 text-xs font-medium tracking-[0.16em] uppercase transition-colors hover:bg-[#141412] hover:text-[#F5F1E9]"
              >
                Show All Stories
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-12"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, idx) => {
                  const spanClass =
                    idx % 3 === 0
                      ? 'lg:col-span-7'
                      : idx % 3 === 1
                        ? 'lg:col-span-5 lg:mt-14'
                        : 'lg:col-span-6';
                  const aspectClass =
                    project.coverAsset.orientation === 'landscape'
                      ? 'aspect-[16/10]'
                      : 'aspect-[3/4]';

                  return (
                    <motion.article
                      key={project.slug}
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className={`group ${spanClass}`}
                    >
                      <div className="relative overflow-hidden">
                        <Link
                          to={`/work/${project.slug}`}
                          data-cursor="View"
                          className="block"
                        >
                          <EditorialImage
                            src={project.coverAsset.src}
                            alt={project.coverAsset.alt}
                            aspectClassName={aspectClass}
                            imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
                            parallax
                            parallaxSpeed={idx % 3 === 0 ? 5 : 4}
                            frame="museum"
                          />
                        </Link>

                        <button
                          type="button"
                          onClick={() => setLightboxIndex(idx)}
                          aria-label={`Open ${project.title} cover in fullscreen lightbox`}
                          className="absolute right-5 bottom-5 z-20 inline-flex h-10 w-10 items-center justify-center border border-[#F5F1E9]/35 bg-[#141412]/75 text-[#F5F1E9] opacity-90 backdrop-blur-sm transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100"
                        >
                          <Maximize2 className="h-4 w-4" strokeWidth={1.5} />
                        </button>
                      </div>

                      <div className="mt-4 border-t border-[#141412]/12 pt-4">
                        <div className="flex items-center justify-between gap-4 text-[11px] font-medium tracking-[0.16em] text-[#77736D] uppercase tabular-nums">
                          <div className="flex items-center gap-2.5">
                            <span className="text-[#A58B63]">{project.number}</span>
                            <span aria-hidden="true">·</span>
                            <span>{project.category}</span>
                          </div>
                          <span>{project.location}</span>
                        </div>

                        <div className="mt-2 flex items-baseline justify-between gap-4">
                          <Link to={`/work/${project.slug}`} className="block">
                            <h2 className="font-serif text-2xl font-normal text-[#141412] transition-colors group-hover:text-[#A58B63] sm:text-3xl">
                              {project.title}
                            </h2>
                          </Link>

                          <Link
                            to={`/work/${project.slug}`}
                            className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-medium tracking-[0.16em] text-[#141412]/65 uppercase transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#141412]"
                          >
                            Story <ArrowRight className="h-3 w-3" />
                          </Link>
                        </div>

                        <p className="mt-1.5 max-w-lg text-sm text-[#77736D]">
                          {project.subtitle}
                        </p>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>

      <FinalCTASection />

      <Lightbox
        slides={lightboxSlides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
