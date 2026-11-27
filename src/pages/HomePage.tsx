import { SEO } from '../components/SEO';
import { HeroSection } from '../sections/HeroSection';
import { StudioIntroSection } from '../sections/StudioIntroSection';
import { SelectedWorkSection } from '../sections/SelectedWorkSection';
import { CinematicStoriesSection } from '../sections/CinematicStoriesSection';
import { ServicesSection } from '../sections/ServicesSection';
import { BehindTheLensSection } from '../sections/BehindTheLensSection';
import { StudioExperienceSection } from '../sections/StudioExperienceSection';
import { TestimonialsSection } from '../sections/TestimonialsSection';
import { SocialGallerySection } from '../sections/SocialGallerySection';
import { FinalCTASection } from '../sections/FinalCTASection';

export function HomePage() {
  return (
    <>
      <SEO
        title="AUREL STUDIO — Art in Every Frame | Luxury Editorial Photography"
        description="An independent luxury photography and visual storytelling studio capturing weddings, pre-weddings, portraits, fashion editorials, and commercial campaigns."
      />
      <HeroSection />
      <StudioIntroSection />
      <SelectedWorkSection />
      <CinematicStoriesSection />
      <ServicesSection />
      <BehindTheLensSection />
      <StudioExperienceSection />
      <TestimonialsSection />
      <SocialGallerySection />
      <FinalCTASection />
    </>
  );
}
