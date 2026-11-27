import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface LightboxSlide {
  src: string;
  alt: string;
  caption?: string;
}

interface LightboxProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function Lightbox({
  slides,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const isOpen = activeIndex !== null && slides[activeIndex] !== undefined;
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && activeIndex !== null) {
        onChangeIndex((activeIndex + 1) % slides.length);
      } else if (e.key === 'ArrowLeft' && activeIndex !== null) {
        onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, activeIndex, slides.length, onClose, onChangeIndex]);

  const currentSlide = isOpen && activeIndex !== null ? slides[activeIndex] : null;

  return (
    <AnimatePresence>
      {isOpen && currentSlide && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen Photograph Viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#141412]/97 p-4 text-[#F5F1E9] backdrop-blur-md sm:p-8"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
            if (Math.abs(delta) > 45) {
              if (delta < 0) {
                onChangeIndex((activeIndex + 1) % slides.length);
              } else {
                onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
              }
            }
            touchStartX.current = null;
          }}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs tracking-[0.2em] text-[#E5DDD1]/80 uppercase tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(slides.length).padStart(2, '0')}
            </span>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close fullscreen image"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#F5F1E9]/20 text-[#F5F1E9] transition-colors hover:bg-[#F5F1E9] hover:text-[#141412]"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Center Photograph */}
          <div className="relative my-auto flex flex-1 items-center justify-center py-4">
            {slides.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  onChangeIndex((activeIndex - 1 + slides.length) % slides.length)
                }
                aria-label="Previous photograph"
                className="absolute left-0 z-10 hidden h-12 w-12 items-center justify-center border border-[#F5F1E9]/15 bg-[#141412]/70 text-[#F5F1E9] transition-colors hover:border-[#F5F1E9] sm:inline-flex"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.4} />
              </button>
            )}

            <motion.div
              key={currentSlide.src}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative border border-[#F5F1E9]/18 bg-[#1B1A17] p-2.5 shadow-2xl sm:p-4"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-[1px] -left-[1px] h-3 w-3 border-t border-l border-[#A58B63]/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-[1px] -right-[1px] h-3 w-3 border-t border-r border-[#A58B63]/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-[1px] -left-[1px] h-3 w-3 border-b border-l border-[#A58B63]/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-[1px] -bottom-[1px] h-3 w-3 border-r border-b border-[#A58B63]/70"
              />
              <img
                src={currentSlide.src}
                alt={currentSlide.alt}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto max-w-full object-contain ring-1 ring-[#F5F1E9]/12"
              />
            </motion.div>

            {slides.length > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % slides.length)}
                aria-label="Next photograph"
                className="absolute right-0 z-10 hidden h-12 w-12 items-center justify-center border border-[#F5F1E9]/15 bg-[#141412]/70 text-[#F5F1E9] transition-colors hover:border-[#F5F1E9] sm:inline-flex"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.4} />
              </button>
            )}
          </div>

          {/* Caption & Mobile Controls */}
          <div className="flex flex-col items-center justify-between gap-4 border-t border-[#F5F1E9]/10 pt-4 sm:flex-row">
            <p className="font-serif text-base italic text-[#E5DDD1] sm:text-lg">
              {currentSlide.caption || currentSlide.alt}
            </p>
            {slides.length > 1 && (
              <div className="flex items-center gap-3 sm:hidden">
                <button
                  type="button"
                  onClick={() =>
                    onChangeIndex((activeIndex - 1 + slides.length) % slides.length)
                  }
                  aria-label="Previous photograph"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[#F5F1E9]/20"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex + 1) % slides.length)}
                  aria-label="Next photograph"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[#F5F1E9]/20"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
