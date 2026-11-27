import { STUDIO_ASSETS, AssetEntry } from './assets';
import { CategorySlug } from './projects';

export interface ServiceItem {
  id: string;
  number: string;
  slug: CategorySlug;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  deliverables: string[];
  timeline: string;
  investmentLabel: string;
  asset: AssetEntry;
  portfolioRoute: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'wedding-photography',
    number: '01',
    slug: 'weddings',
    title: 'Wedding Photography',
    shortTitle: 'Wedding Photography',
    summary:
      'Intimate, multi-day documentary and editorial coverage for Indian and international celebrations.',
    description:
      'From quiet morning bridal preparations and sacred rituals to dusk receptions, we document multi-day weddings with calm discretion, architectural sensibility, and heirloom color grading.',
    deliverables: [
      'Lead artistic director & curated editorial photography team',
      'Curated private online archive & high-resolution print files',
      'Optional 35mm / 120mm analog film coverage',
      'Bespoke linen-bound heirloom monograph design',
    ],
    timeline: 'Delivered within 6–8 weeks',
    investmentLabel: 'Request a Quote',
    asset: STUDIO_ASSETS.weddingCourtyardCouple,
    portfolioRoute: '/weddings',
  },
  {
    id: 'pre-wedding-sessions',
    number: '02',
    slug: 'pre-weddings',
    title: 'Pre-Wedding & Couple Sessions',
    shortTitle: 'Pre-Wedding & Couple Sessions',
    summary:
      'Editorial destination essays crafted around landscape, wardrobe, and unforced connection.',
    description:
      'Unhurried half-day or multi-location sessions set in heritage courtyards, coastal cliffs, or quiet dunes—directed gently so every frame feels like cinema rather than choreography.',
    deliverables: [
      'Location scouting & golden-hour light planning',
      'Wardrobe & tonal palette consultation',
      'Curated gallery of color-graded high-resolution photographs',
      'Fine-art archival print selection ready for framing',
    ],
    timeline: 'Delivered within 3–4 weeks',
    investmentLabel: 'Request a Quote',
    asset: STUDIO_ASSETS.preweddingUdaipurBoat,
    portfolioRoute: '/pre-weddings',
  },
  {
    id: 'portrait-lifestyle',
    number: '03',
    slug: 'portraits',
    title: 'Portrait & Lifestyle Photography',
    shortTitle: 'Portrait & Lifestyle',
    summary:
      'Fine-art portraits for creatives, founders, families, and personal editorial archives.',
    description:
      'Quiet, character-driven portraiture photographed in our natural-light studio or a meaningful architectural environment, honoring natural skin tone and honest expression.',
    deliverables: [
      'Two-hour unhurried studio or environmental sitting',
      'Monochrome silver-gelatin inspired & warm color edits',
      'Editorial retouching preserving natural skin texture',
      'Museum-grade cotton rag print options',
    ],
    timeline: 'Delivered within 2 weeks',
    investmentLabel: 'Request a Quote',
    asset: STUDIO_ASSETS.portraitMonochromeArtist,
    portfolioRoute: '/portraits',
  },
  {
    id: 'fashion-editorial',
    number: '04',
    slug: 'fashion',
    title: 'Fashion & Editorial Photography',
    shortTitle: 'Fashion & Editorial',
    summary:
      'Campaigns, couture lookbooks, and magazine stories built with sculptural restraint.',
    description:
      'Collaborative production with designers, stylists, and art directors to craft distinctive visual worlds that highlight silhouette, drape, and textile provenance.',
    deliverables: [
      'Pre-production moodboarding & lighting treatment',
      'Full-day studio or architectural location production',
      'Campaign selects formatted for print & digital lookbooks',
      'Color-calibrated master TIFF & web deliverables',
    ],
    timeline: 'Custom campaign schedule',
    investmentLabel: 'Request a Quote',
    asset: STUDIO_ASSETS.fashionDrapedSilk,
    portfolioRoute: '/fashion',
  },
  {
    id: 'commercial-product',
    number: '05',
    slug: 'commercial',
    title: 'Commercial & Product Photography',
    shortTitle: 'Commercial & Product',
    summary:
      'Tactile still-life and brand storytelling for fragrance, horology, skincare, and design houses.',
    description:
      'Bespoke set styling with authentic mineral stone, natural botanicals, and precision directional light to communicate material quality without artificial visual noise.',
    deliverables: [
      'Art direction & bespoke tactile surface sourcing',
      'Macro product & editorial lifestyle compositions',
      'Multi-aspect deliverables for campaigns & e-commerce',
      'Usage licensing tailored to brand territories',
    ],
    timeline: 'Delivered within 2–3 weeks',
    investmentLabel: 'Request a Quote',
    asset: STUDIO_ASSETS.commercialLuxuryPerfume,
    portfolioRoute: '/commercial',
  },
];
