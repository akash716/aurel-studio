import { ReactNode, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Preloader } from '../components/Preloader';
import { CustomViewCursor } from '../components/MotionPrimitives';
import { useLenis } from '../hooks/useLenis';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export function MainLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const reducedMotion = usePrefersReducedMotion();

  useLenis(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="relative flex min-h-screen flex-col bg-[#F5F1E9] text-[#141412]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-[#141412] focus:px-4 focus:py-2 focus:text-xs focus:tracking-[0.16em] focus:text-[#F5F1E9] focus:uppercase"
      >
        Skip to content
      </a>

      <Preloader />
      <CustomViewCursor />
      <Header />

      <main id="main-content" className="flex-1">
        {reducedMotion ? (
          children
        ) : (
          <motion.div
            key={pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {children}
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
}
