import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { STUDIO_ASSETS } from '../data/assets';
import { studioConfig } from '../config/studioConfig';
import { EditorialImage } from '../components/EditorialImage';
import { Lightbox } from '../components/Lightbox';
import { AnimatedContent, CinematicSectionHeader } from '../components/MotionPrimitives';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const CONTACT_SHEET_FRAMES = [
  STUDIO_ASSETS.weddingCourtyardCouple,
  STUDIO_ASSETS.preweddingUdaipurBoat,
  STUDIO_ASSETS.portraitMonochromeArtist,
  STUDIO_ASSETS.fashionDrapedSilk,
  STUDIO_ASSETS.commercialLuxuryPerfume,
  STUDIO_ASSETS.preweddingMonsoonVeranda,
];

export function SocialGallerySection() {
  const reducedMotion = usePrefersReducedMotion();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const slides = CONTACT_SHEET_FRAMES.map((asset) => ({
    src: asset.src,
    alt: asset.alt,
    caption: asset.caption,
  }));

  return (
    <section className="border-t border-[#141412]/10 bg-[#F5F1E9] pt-20 pb-24 text-[#141412]">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <CinematicSectionHeader
            eyebrow="Curated Contact Sheet"
            titleClassName="mt-2 font-serif text-3xl font-light sm:text-4xl"
            title={
              <>
                Life through our <em className="italic">lens.</em>
              </>
            }
          />

          <AnimatedContent delay={0.14}>
            {studioConfig.social.isConfigured && studioConfig.social.instagramUrl ? (
              <a
                href={studioConfig.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-b border-[#141412]/35 pb-1 text-xs font-medium tracking-[0.16em] uppercase hover:border-[#141412]"
              >
                Follow on Instagram <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <p className="text-xs text-[#77736D]">
                Curated Studio Contact Sheet · Instagram URL configurable in studioConfig (
                {studioConfig.social.instagramHandle})
              </p>
            )}
          </AnimatedContent>
        </div>
      </div>

      {/* Edge-to-edge 6-frame contact sheet with staggered shutter reveal */}
      <div className="mt-10 grid grid-cols-2 gap-2 px-2 sm:grid-cols-3 lg:grid-cols-6 lg:gap-3 lg:px-3">
        {CONTACT_SHEET_FRAMES.map((asset, idx) => (
          <motion.button
            key={asset.id}
            type="button"
            initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 0.7,
              delay: idx * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            onClick={() => setLightboxIndex(idx)}
            data-cursor="Zoom"
            aria-label={`Inspect contact sheet frame ${idx + 1}: ${asset.caption || asset.alt}`}
            className="group relative overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-[#A58B63]"
          >
            <EditorialImage
              src={asset.src}
              alt={asset.alt}
              aspectClassName="aspect-[3/4]"
              imgClassName="transition-transform duration-700 group-hover:scale-105"
              frame="contact"
            />
            <span className="pointer-events-none absolute bottom-3.5 left-3.5 z-20 bg-[#141412]/75 px-1.5 py-0.5 text-[10px] tracking-[0.14em] text-[#F5F1E9] opacity-0 transition-opacity duration-300 group-hover:opacity-100 tabular-nums">
              {String(idx + 1).padStart(2, '0')}
            </span>
          </motion.button>
        ))}
      </div>

      <Lightbox
        slides={slides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
