import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { studioConfig } from '../config/studioConfig';
import { STUDIO_ASSETS } from '../data/assets';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const SESSION_KEY = 'aurel_studio_intro_seen';

export function Preloader() {
  const reducedMotion = usePrefersReducedMotion();
  const [active, setActive] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!active) return;

    if (reducedMotion) {
      setActive(false);
      try {
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // ignore
      }
      return;
    }

    let cancelled = false;
    let heroLoaded = false;
    let fontsReady = false;
    const minDurationPassed = new Promise<void>((resolve) => setTimeout(resolve, 950));
    const maxTimeout = setTimeout(() => {
      if (!cancelled) finish();
    }, 1850);

    const img = new Image();
    img.src = STUDIO_ASSETS.heroIndianWedding.src;
    const imagePromise = new Promise<void>((resolve) => {
      if (img.complete) {
        heroLoaded = true;
        resolve();
      } else {
        img.onload = () => {
          heroLoaded = true;
          resolve();
        };
        img.onerror = () => {
          heroLoaded = true;
          resolve();
        };
      }
    });

    const fontPromise =
      document.fonts?.ready?.then(() => {
        fontsReady = true;
      }) ?? Promise.resolve();

    // Organic real-state progress updates without fake percentage counters
    setProgress(25);
    imagePromise.then(() => {
      if (!cancelled) setProgress((p) => Math.max(p, 65));
    });
    fontPromise.then(() => {
      if (!cancelled) setProgress((p) => Math.max(p, 85));
    });

    function finish() {
      if (cancelled) return;
      setProgress(100);
      setExiting(true);
      try {
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // ignore
      }
      setTimeout(() => {
        if (!cancelled) setActive(false);
      }, 650);
    }

    Promise.all([minDurationPassed, imagePromise, fontPromise]).then(() => {
      if (heroLoaded || fontsReady) {
        finish();
      }
    });

    return () => {
      cancelled = true;
      clearTimeout(maxTimeout);
    };
  }, [active, reducedMotion]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          role="status"
          aria-label="Loading Aurel Studio"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          animate={
            exiting
              ? { clipPath: 'inset(0% 0% 100% 0%)' }
              : { clipPath: 'inset(0% 0% 0% 0%)' }
          }
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#141412] px-6 text-[#F5F1E9]"
        >
          <div className="w-full max-w-md text-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: exiting ? 0 : 1, y: exiting ? -8 : 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-3xl tracking-[0.22em] text-[#F5F1E9] sm:text-4xl"
            >
              {studioConfig.brand.name}
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: exiting ? 0 : 0.7 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mt-3 font-serif text-sm italic tracking-[0.06em] text-[#E5DDD1]"
            >
              {studioConfig.brand.tagline}
            </motion.p>

            <div className="mx-auto mt-8 h-[1px] w-48 overflow-hidden bg-[#F5F1E9]/15">
              <div
                style={{ transform: `scaleX(${progress / 100})` }}
                className="h-full w-full origin-left bg-[#A58B63] transition-transform duration-500 ease-out"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
