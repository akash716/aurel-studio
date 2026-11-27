import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { X, ArrowUpRight } from 'lucide-react';
import { studioConfig } from '../config/studioConfig';
import { STUDIO_ASSETS } from '../data/assets';
import { EditorialImage } from './EditorialImage';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MOBILE_LINKS = [
  { label: 'Home', to: '/', number: '01' },
  { label: 'Work', to: '/work', number: '02' },
  { label: 'Studio', to: '/studio', number: '03' },
  { label: 'Services', to: '/services', number: '04' },
  { label: 'Contact', to: '/contact', number: '05' },
];

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const timer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[80] flex flex-col justify-between overflow-y-auto bg-[#141412] px-6 py-6 text-[#F5F1E9] sm:px-10"
        >
          <div className="flex items-center justify-between border-b border-[#F5F1E9]/10 pb-5">
            <Link
              to="/"
              onClick={onClose}
              className="font-serif text-lg tracking-[0.2em] uppercase"
            >
              {studioConfig.brand.name}
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#F5F1E9]/20 text-[#F5F1E9] transition-colors hover:bg-[#F5F1E9] hover:text-[#141412]"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          <div className="my-auto grid gap-10 py-8 md:grid-cols-12 md:items-center">
            <nav aria-label="Mobile Primary Links" className="flex flex-col gap-3 md:col-span-7">
              {MOBILE_LINKS.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.06 * idx,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Link
                    to={item.to}
                    onClick={onClose}
                    className="group flex items-baseline gap-4 py-1"
                  >
                    <span className="text-xs tracking-[0.16em] text-[#A58B63] tabular-nums">
                      {item.number}
                    </span>
                    <span className="font-serif text-4xl leading-tight font-light tracking-tight text-[#F5F1E9] transition-transform duration-300 group-hover:translate-x-2 sm:text-5xl">
                      {item.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="hidden md:col-span-5 md:block">
              <EditorialImage
                src={STUDIO_ASSETS.weddingBridalDetail.src}
                alt={STUDIO_ASSETS.weddingBridalDetail.alt}
                className="ml-auto max-w-xs"
                aspectClassName="aspect-[3/4]"
                frame="gallery"
                tone="dark"
              />
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-[#F5F1E9]/10 pt-5 text-sm text-[#E5DDD1]/80 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-6">
              <Link
                to="/contact"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 font-medium text-[#F5F1E9] underline underline-offset-4"
              >
                Book a Session <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={`mailto:${studioConfig.contact.email}`}
                className="hover:text-[#F5F1E9]"
              >
                {studioConfig.contact.email}
              </a>
            </div>
            <p className="text-xs tracking-[0.08em] text-[#77736D] uppercase">
              {studioConfig.brand.foundedLocation}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
