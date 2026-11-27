import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/testimonials';
import { EditorialImage } from '../components/EditorialImage';
import { studioConfig } from '../config/studioConfig';

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  const current = TESTIMONIALS[index];

  return (
    <section
      aria-label="Client Reflections"
      className="bg-[#141412] py-24 text-[#F5F1E9] sm:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
              >
                <EditorialImage
                  src={current.asset.src}
                  alt={current.asset.alt}
                  className="max-w-sm"
                  aspectClassName="aspect-[3/4]"
                  frame="museum"
                  tone="dark"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F5F1E9]/14 pb-4">
              <p className="text-[11px] font-medium tracking-[0.22em] text-[#A58B63] uppercase">
                Client Reflections
              </p>
              {studioConfig.sampleContentNotice.testimonialsAreSample && (
                <p className="text-[11px] tracking-[0.06em] text-[#E5DDD1]/55">
                  Sample Editorial Note · Replaceable in Studio Config
                </p>
              )}
            </div>

            <div className="mt-10 min-h-[210px]">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={current.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="font-serif text-3xl leading-[1.28] font-light text-[#F5F1E9] sm:text-4xl lg:text-[2.7rem]">
                    &ldquo;<em className="italic text-[#E5DDD1]">{current.quote}</em>&rdquo;
                  </p>
                  <footer className="mt-8">
                    <p className="text-sm font-medium text-[#F5F1E9]">{current.author}</p>
                    <p className="mt-1 text-xs text-[#E5DDD1]/65">{current.context}</p>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            <div className="mt-10 flex items-center justify-between border-t border-[#F5F1E9]/14 pt-6">
              <span className="text-xs tracking-[0.2em] text-[#E5DDD1]/70 tabular-nums">
                {String(index + 1).padStart(2, '0')} /{' '}
                {String(TESTIMONIALS.length).padStart(2, '0')}
              </span>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[#F5F1E9]/20 text-[#F5F1E9] transition-colors hover:border-[#F5F1E9] hover:bg-[#F5F1E9] hover:text-[#141412]"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.4} />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[#F5F1E9]/20 text-[#F5F1E9] transition-colors hover:border-[#F5F1E9] hover:bg-[#F5F1E9] hover:text-[#141412]"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.4} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
