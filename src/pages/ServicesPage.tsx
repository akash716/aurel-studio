import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import { studioConfig } from '../config/studioConfig';
import { EditorialImage } from '../components/EditorialImage';
import { SEO } from '../components/SEO';
import { FinalCTASection } from '../sections/FinalCTASection';
import { AnimatedContent, ImageReveal } from '../components/MotionPrimitives';

export function ServicesPage() {
  return (
    <>
      <SEO
        title="Photography Services"
        description="Commission AUREL STUDIO for wedding photography, pre-wedding sessions, portrait sittings, fashion editorials, and luxury commercial campaigns."
      />

      <div className="bg-[#F5F1E9] pt-32 text-[#141412] sm:pt-40">
        <div className="mx-auto max-w-[1440px] px-6 pb-20 sm:px-10 lg:px-14">
          <AnimatedContent className="max-w-4xl">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#A58B63] uppercase">
              Services &amp; Commissions
            </p>
            <h1 className="text-section-display mt-4 font-serif font-light">
              Crafted around the <em className="italic">rhythm</em> of each story.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#77736D]">
              {studioConfig.pricing.currencyNote} Every commission includes bespoke creative
              planning, natural-tone editing, and private high-resolution delivery.
            </p>
          </AnimatedContent>

          <div className="mt-16 divide-y divide-[#141412]/12 border-t border-b border-[#141412]/12">
            {SERVICES.map((service, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <section
                  key={service.id}
                  id={service.slug}
                  className="grid items-center gap-12 py-16 lg:grid-cols-12 lg:py-24"
                >
                  <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                    <ImageReveal>
                      <EditorialImage
                        src={service.asset.src}
                        alt={service.asset.alt}
                        aspectClassName={
                          service.asset.orientation === 'landscape'
                            ? 'aspect-[4/3]'
                            : 'aspect-[3/4]'
                        }
                      />
                    </ImageReveal>
                  </div>

                  <AnimatedContent className={`lg:col-span-7 ${reversed ? 'lg:order-1 lg:pr-10' : 'lg:pl-10'}`}>
                    <div className="flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-[#A58B63] uppercase tabular-nums">
                      <span>{service.number}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#77736D]">{service.timeline}</span>
                    </div>

                    <h2 className="mt-3 font-serif text-4xl font-light text-[#141412] sm:text-5xl">
                      {service.title}
                    </h2>

                    <p className="mt-5 text-base leading-[1.75] text-[#141412]/80">
                      {service.description}
                    </p>

                    <div className="mt-8 border-t border-[#141412]/10 pt-6">
                      <h3 className="text-[11px] font-medium tracking-[0.18em] text-[#77736D] uppercase">
                        Included Deliverables
                      </h3>
                      <ul className="mt-4 grid gap-2.5 text-sm text-[#141412]/85 sm:grid-cols-2">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-[#A58B63]">—</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-5">
                      <Link
                        to={`/contact?service=${service.slug}`}
                        className="inline-flex items-center gap-2.5 border border-[#141412] bg-[#141412] px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#F5F1E9] uppercase transition-colors hover:bg-transparent hover:text-[#141412]"
                      >
                        {service.investmentLabel} <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        to={service.portfolioRoute}
                        className="border-b border-[#141412]/35 pb-1 text-xs font-medium tracking-[0.16em] text-[#141412] uppercase hover:border-[#141412]"
                      >
                        Explore {service.shortTitle}
                      </Link>
                    </div>
                  </AnimatedContent>
                </section>
              );
            })}
          </div>
        </div>
      </div>

      <FinalCTASection />
    </>
  );
}
