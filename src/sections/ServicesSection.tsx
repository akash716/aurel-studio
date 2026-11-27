import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Plus, Minus } from 'lucide-react';
import { SERVICES } from '../data/services';
import { EditorialImage } from '../components/EditorialImage';
import {
  AnimatedContent,
  CinematicSectionHeader,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { studioConfig } from '../config/studioConfig';

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(0);

  const activeService = SERVICES[activeIndex];

  return (
    <section className="bg-[#F5F1E9] py-24 text-[#141412] sm:py-32">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid gap-10 border-b border-[#141412]/12 pb-12 lg:grid-cols-12 lg:items-end">
          <CinematicSectionHeader
            eyebrow="Commissions & Disciplines"
            title={
              <>
                Made for the moments that <em className="italic">matter.</em>
              </>
            }
            className="lg:col-span-7"
          />

          <AnimatedContent delay={0.16} className="lg:col-span-5 lg:text-right">
            <p className="text-sm leading-relaxed text-[#77736D]">
              {studioConfig.pricing.currencyNote}
            </p>
            <Link
              to="/services"
              className="mt-4 inline-flex items-center gap-2 border-b border-[#141412]/35 pb-1 text-xs font-medium tracking-[0.18em] uppercase transition-colors hover:border-[#141412]"
            >
              Full Service Details <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </AnimatedContent>
        </div>

        {/* Desktop Zero-Layout-Shift Numbered Index + Sticky Exhibition Showcase */}
        <div className="mt-14 hidden gap-14 lg:grid lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <StaggerGroup stagger={0.07}>
              <ul className="divide-y divide-[#141412]/12 border-b border-[#141412]/12">
                {SERVICES.map((service, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <li key={service.id}>
                      <StaggerItem>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onFocus={() => setActiveIndex(idx)}
                          onClick={() => setActiveIndex(idx)}
                          aria-current={isActive ? 'true' : undefined}
                          className="group flex w-full items-baseline justify-between gap-6 py-8 text-left transition-colors"
                        >
                          <div className="flex items-baseline gap-6">
                            <span
                              className={`text-xs font-medium tracking-[0.18em] tabular-nums transition-colors ${
                                isActive ? 'text-[#A58B63]' : 'text-[#77736D]'
                              }`}
                            >
                              {service.number}
                            </span>
                            <div>
                              <h3
                                className={`font-serif text-3xl transition-transform duration-300 ${
                                  isActive
                                    ? 'translate-x-2 text-[#141412]'
                                    : 'text-[#141412]/60 group-hover:text-[#141412]'
                                }`}
                              >
                                {service.title}
                              </h3>
                              <p
                                className={`mt-1.5 max-w-md text-xs transition-colors ${
                                  isActive ? 'text-[#77736D]' : 'text-[#77736D]/60'
                                }`}
                              >
                                {service.summary}
                              </p>
                            </div>
                          </div>

                          <ArrowRight
                            className={`h-4 w-4 shrink-0 transition-all duration-300 ${
                              isActive
                                ? 'translate-x-0 text-[#141412] opacity-100'
                                : '-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-60'
                            }`}
                            strokeWidth={1.4}
                          />
                        </button>
                      </StaggerItem>
                    </li>
                  );
                })}
              </ul>
            </StaggerGroup>
          </div>

          {/* Sticky Right-Hand Showcase Panel */}
          <AnimatedContent delay={0.18} className="sticky top-28 lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0.4, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="grid gap-8 sm:grid-cols-12 sm:items-start"
              >
                <div className="sm:col-span-7">
                  <EditorialImage
                    src={activeService.asset.src}
                    alt={activeService.asset.alt}
                    aspectClassName="aspect-[3/4]"
                    caption={activeService.title}
                    frame="museum"
                  />
                </div>

                <div className="flex flex-col justify-between border-t border-[#141412]/15 pt-5 sm:col-span-5 sm:border-t-0 sm:pt-0">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.18em] text-[#A58B63] uppercase tabular-nums">
                      {activeService.number} · {activeService.investmentLabel}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#141412]/80">
                      {activeService.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#141412]/10 pt-4 text-xs text-[#77736D]">
                      {activeService.deliverables.map((item) => (
                        <li key={item}>— {item}</li>
                      ))}
                    </ul>

                    <p className="mt-4 text-[11px] tracking-[0.06em] text-[#77736D]">
                      {activeService.timeline}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-col items-start gap-4">
                    <Link
                      to={`/contact?service=${activeService.slug}`}
                      className="inline-flex w-full items-center justify-center gap-2 border border-[#141412] bg-[#141412] px-5 py-3 text-[11px] font-medium tracking-[0.16em] text-[#F5F1E9] uppercase transition-colors hover:bg-transparent hover:text-[#141412]"
                    >
                      Book This Service <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to={activeService.portfolioRoute}
                      className="border-b border-[#141412]/35 pb-1 text-[11px] font-medium tracking-[0.16em] text-[#141412] uppercase hover:border-[#141412]"
                    >
                      Explore {activeService.shortTitle}
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </AnimatedContent>
        </div>

        {/* Mobile & Tablet Interactive Accordion */}
        <StaggerGroup stagger={0.07} className="mt-8 divide-y divide-[#141412]/12 border-b border-[#141412]/12 lg:hidden">
          {SERVICES.map((service, idx) => {
            const isOpen = mobileOpenIndex === idx;
            return (
              <StaggerItem key={service.id} className="py-5">
                <button
                  type="button"
                  onClick={() => setMobileOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs font-medium tracking-[0.16em] text-[#A58B63] tabular-nums">
                      {service.number}
                    </span>
                    <span className="font-serif text-2xl text-[#141412]">{service.title}</span>
                  </div>
                  {isOpen ? (
                    <Minus className="h-4 w-4 shrink-0 text-[#141412]" />
                  ) : (
                    <Plus className="h-4 w-4 shrink-0 text-[#77736D]" />
                  )}
                </button>

                {isOpen && (
                  <div className="mt-4 space-y-4">
                    <EditorialImage
                      src={service.asset.src}
                      alt={service.asset.alt}
                      aspectClassName="aspect-[4/3]"
                    />
                    <p className="text-sm leading-relaxed text-[#141412]/80">
                      {service.description}
                    </p>
                    <p className="text-xs text-[#77736D]">
                      {service.timeline} · {service.investmentLabel}
                    </p>
                    <div className="flex flex-wrap gap-3 pt-1">
                      <Link
                        to={`/contact?service=${service.slug}`}
                        className="inline-flex items-center gap-2 bg-[#141412] px-5 py-3 text-xs font-medium tracking-[0.14em] text-[#F5F1E9] uppercase"
                      >
                        Request a Quote <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        to={service.portfolioRoute}
                        className="inline-flex items-center border border-[#141412]/30 px-5 py-3 text-xs font-medium tracking-[0.14em] text-[#141412] uppercase"
                      >
                        View Work
                      </Link>
                    </div>
                  </div>
                )}
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
