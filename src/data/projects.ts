import { STUDIO_ASSETS, AssetEntry } from './assets';

export type CategorySlug =
  | 'weddings'
  | 'pre-weddings'
  | 'portraits'
  | 'fashion'
  | 'commercial';

export interface CategoryMeta {
  slug: CategorySlug;
  label: string;
  route: string;
  description: string;
  headline: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: 'weddings',
    label: 'Weddings',
    route: '/weddings',
    headline: 'Heirlooms of emotion, architecture, and unscripted devotion.',
    description:
      'Multi-day Indian and destination weddings documented with editorial restraint, natural light sensitivity, and deep cultural reverence.',
  },
  {
    slug: 'pre-weddings',
    label: 'Pre-Weddings',
    route: '/pre-weddings',
    headline: 'Quiet chapters shaped by landscape, light, and unhurried presence.',
    description:
      'Intimate couple essays photographed across deserts, misty lakes, and heritage verandas before the celebrations begin.',
  },
  {
    slug: 'portraits',
    label: 'Portraits & Lifestyle',
    route: '/portraits',
    headline: 'Honest portraiture built on stillness, texture, and character.',
    description:
      'Fine-art studio and environmental portraits of artists, families, and cultural figures rendered with timeless tonal depth.',
  },
  {
    slug: 'fashion',
    label: 'Fashion & Editorial',
    route: '/fashion',
    headline: 'Sculptural silhouettes conversing with architectural space.',
    description:
      'Lookbooks, designer campaigns, and magazine stories balancing movement, textile craft, and dramatic natural light.',
  },
  {
    slug: 'commercial',
    label: 'Commercial & Product',
    route: '/commercial',
    headline: 'Tactile still-life storytelling for discerning luxury houses.',
    description:
      'Considered visual campaigns for horology, fine fragrance, skincare, and artisanal objects rooted in material honesty.',
  },
];

export interface ProjectGalleryItem {
  asset: AssetEntry;
  layout: 'full' | 'split-pair-left' | 'split-pair-right' | 'centered';
  caption: string;
}

export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  categorySlug: CategorySlug;
  location: string;
  year: string;
  coverAsset: AssetEntry;
  featuredOnHome: boolean;
  homeGridSpan?: 'tall' | 'wide' | 'standard';
  intro: string;
  story: string[];
  credits: { label: string; value: string }[];
  gallery: ProjectGalleryItem[];
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'ananya-and-kabir-udaipur',
    number: '01',
    title: 'Ananya & Kabir — Courtyard of Light',
    subtitle: 'Three-day heritage palace wedding in Udaipur',
    category: 'Weddings',
    categorySlug: 'weddings',
    location: 'Udaipur, Rajasthan',
    year: '2026',
    coverAsset: STUDIO_ASSETS.weddingCourtyardCouple,
    featuredOnHome: true,
    homeGridSpan: 'tall',
    intro:
      'Set across sunlit sandstone arches and candlelit lake terraces, Ananya and Kabir’s celebration unfolded like a living family heirloom—measured, joyous, and deeply intimate.',
    story: [
      'Rather than staging monumental tableaux, our direction followed the quiet breath between rituals: the rustle of handloom zardozi against limestone, an unguarded laugh during the pheras, and the hush of a hundred brass diyas reflecting on Lake Pichola.',
      'Photographed across medium-format digital and 35mm film stocks to preserve natural skin luminescence, soft marigold warmth, and architectural scale.',
    ],
    credits: [
      { label: 'Location', value: 'City Palace Enclave, Udaipur' },
      { label: 'Commission', value: 'Three-Day Wedding Essay' },
      { label: 'Medium', value: '35mm & Medium Format' },
      { label: 'Status', value: 'Curated Sample Story' },
    ],
    gallery: [
      {
        asset: STUDIO_ASSETS.heroIndianWedding,
        layout: 'full',
        caption: 'Golden hour pheras beneath carved sandstone arches.',
      },
      {
        asset: STUDIO_ASSETS.weddingBridalDetail,
        layout: 'split-pair-left',
        caption: 'Morning veil preparations by the east colonnade window.',
      },
      {
        asset: STUDIO_ASSETS.weddingCourtyardCouple,
        layout: 'split-pair-right',
        caption: 'First walk together through the heritage archway.',
      },
      {
        asset: STUDIO_ASSETS.weddingMandapEvening,
        layout: 'full',
        caption: 'Twilight mandap framed by jasmine garlands and still water.',
      },
      {
        asset: STUDIO_ASSETS.weddingSangeetLaughter,
        layout: 'centered',
        caption: 'Late-evening reception beneath amber courtyard lights.',
      },
    ],
  },
  {
    slug: 'thar-horizon-twilight-essay',
    number: '02',
    title: 'Dunes at Dusk — Meera & Dev',
    subtitle: 'Windswept desert and dawn lake pre-wedding study',
    category: 'Pre-Weddings',
    categorySlug: 'pre-weddings',
    location: 'Jaisalmer & Udaipur',
    year: '2026',
    coverAsset: STUDIO_ASSETS.preweddingRajasthanDunes,
    featuredOnHome: true,
    homeGridSpan: 'wide',
    intro:
      'A minimalist pre-wedding commission built around wind, silence, and raw linen—leaving ornate backdrops behind in favor of pure horizon and natural gesture.',
    story: [
      'Beginning before sunrise on misty waters and concluding across the amber ridgelines of the Thar desert, this essay invites the landscape to breathe alongside the couple.',
      'Every frame was composed with minimal crew presence, allowing conversation and stillness to dictate rhythm rather than forced posing.',
    ],
    credits: [
      { label: 'Location', value: 'Thar Desert & Pichola Waters' },
      { label: 'Commission', value: 'Two-Day Pre-Wedding Editorial' },
      { label: 'Styling', value: 'Raw Handloom Linen & Silk' },
      { label: 'Status', value: 'Curated Sample Story' },
    ],
    gallery: [
      {
        asset: STUDIO_ASSETS.preweddingRajasthanDunes,
        layout: 'full',
        caption: 'Twilight stillness along the desert ridge.',
      },
      {
        asset: STUDIO_ASSETS.preweddingUdaipurBoat,
        layout: 'split-pair-left',
        caption: 'Dawn mist from a weathered wooden rowboat.',
      },
      {
        asset: STUDIO_ASSETS.preweddingMonsoonVeranda,
        layout: 'split-pair-right',
        caption: 'Warm amber shelter during an afternoon monsoon shower.',
      },
    ],
  },
  {
    slug: 'chiaroscuro-atelier-portraits',
    number: '03',
    title: 'Stillness in Chiaroscuro',
    subtitle: 'Studio & environmental portraits of artists and thinkers',
    category: 'Portraits & Lifestyle',
    categorySlug: 'portraits',
    location: 'Mumbai Atelier',
    year: '2026',
    coverAsset: STUDIO_ASSETS.portraitMonochromeArtist,
    featuredOnHome: true,
    homeGridSpan: 'standard',
    intro:
      'An ongoing portrait monograph exploring how north-facing window light, lime-washed walls, and unhurried conversation reveal character without artifice.',
    story: [
      'Shot exclusively with natural daylight and single-modifier bounce cards, each sitting lasts two quiet hours with no artificial time pressure.',
      'Skin texture, dust on clay-stained hands, and subtle tonal gradients remain untouched in post-production.',
    ],
    credits: [
      { label: 'Location', value: 'Bandra Natural-Light Loft' },
      { label: 'Commission', value: 'Editorial Portrait Series' },
      { label: 'Format', value: 'Monochrome & Warm Color' },
      { label: 'Status', value: 'Curated Sample Story' },
    ],
    gallery: [
      {
        asset: STUDIO_ASSETS.heroEditorialPortrait,
        layout: 'full',
        caption: 'Raw linen study against textured charcoal plaster.',
      },
      {
        asset: STUDIO_ASSETS.portraitMonochromeArtist,
        layout: 'split-pair-left',
        caption: 'Sculptor in her morning ceramic studio.',
      },
      {
        asset: STUDIO_ASSETS.portraitWarmEditorial,
        layout: 'split-pair-right',
        caption: 'Late afternoon stillness beside sheer linen drapes.',
      },
    ],
  },
  {
    slug: 'travertine-silhouettes-campaign',
    number: '04',
    title: 'Monolith & Drape',
    subtitle: 'Autumn architectural campaign in sculpted wool and silk',
    category: 'Fashion & Editorial',
    categorySlug: 'fashion',
    location: 'Milan & New Delhi',
    year: '2026',
    coverAsset: STUDIO_ASSETS.fashionDrapedSilk,
    featuredOnHome: true,
    homeGridSpan: 'tall',
    intro:
      'Set inside monumental travertine colonnades and quiet contemporary galleries, this fashion story pairs fluid espresso silk and sharp wool tailoring against raw stone geometry.',
    story: [
      'Working strictly between blue hour and sharp mid-morning shafts of light, the campaign emphasizes textile weight, stride, and negative architectural space.',
    ],
    credits: [
      { label: 'Location', value: 'Contemporary Stone Gallery' },
      { label: 'Commission', value: 'Autumn Lookbook & Campaign' },
      { label: 'Direction', value: 'Architectural Minimalism' },
      { label: 'Status', value: 'Curated Sample Story' },
    ],
    gallery: [
      {
        asset: STUDIO_ASSETS.heroFashionCampaign,
        layout: 'full',
        caption: 'Camel wool silhouette at twilight beneath travertine arches.',
      },
      {
        asset: STUDIO_ASSETS.fashionDrapedSilk,
        layout: 'split-pair-left',
        caption: 'Diagonal sunlight catching pleated espresso silk.',
      },
      {
        asset: STUDIO_ASSETS.fashionMonochromeTailoring,
        layout: 'split-pair-right',
        caption: 'Structured wool suiting against cast concrete stairs.',
      },
    ],
  },
  {
    slug: 'tactile-objects-material-studies',
    number: '05',
    title: 'Objects of Quiet Permanence',
    subtitle: 'Still-life campaigns for fine fragrance, horology, and botanical skincare',
    category: 'Commercial & Product',
    categorySlug: 'commercial',
    location: 'Studio Still-Life Table',
    year: '2026',
    coverAsset: STUDIO_ASSETS.commercialLuxuryPerfume,
    featuredOnHome: true,
    homeGridSpan: 'standard',
    intro:
      'Commercial photography elevated to tactile art direction—pairing honed travertine, basalt, olive shadows, and natural daylight with precision macro detail.',
    story: [
      'Every surface is chosen in real life rather than composited digitally, allowing authentic refraction through amber glass and brushed champagne-gold bevels.',
    ],
    credits: [
      { label: 'Location', value: 'AUREL Still-Life Stage' },
      { label: 'Commission', value: 'Luxury Product Trio' },
      { label: 'Surfaces', value: 'Travertine, Basalt & Limestone' },
      { label: 'Status', value: 'Curated Sample Story' },
    ],
    gallery: [
      {
        asset: STUDIO_ASSETS.commercialTimepieceMacro,
        layout: 'full',
        caption: 'Brushed gold bezel and matte slate dial on dark basalt.',
      },
      {
        asset: STUDIO_ASSETS.commercialLuxuryPerfume,
        layout: 'split-pair-left',
        caption: 'Amber glass parfum flacon in late afternoon foliage shadow.',
      },
      {
        asset: STUDIO_ASSETS.commercialSkincareCeramic,
        layout: 'split-pair-right',
        caption: 'Matte stoneware botanical vessels on warm limestone.',
      },
    ],
  },
  {
    slug: 'candlelit-vows-jaipur-twilight',
    number: '06',
    title: 'Vows Beneath Candlelight',
    subtitle: 'Intimate dusk ceremony and lakeside mandap study',
    category: 'Weddings',
    categorySlug: 'weddings',
    location: 'Jaipur, Rajasthan',
    year: '2026',
    coverAsset: STUDIO_ASSETS.weddingMandapEvening,
    featuredOnHome: false,
    intro:
      'An intimate evening wedding centered on warm candlelight, heritage stonework, and unhurried family presence.',
    story: [
      'Captured without intrusive flash, relying solely on hundreds of pillar candles and twilight reflections to preserve the atmosphere as guests experienced it.',
    ],
    credits: [
      { label: 'Location', value: 'Amer Foothills, Jaipur' },
      { label: 'Commission', value: 'Evening Ceremony & Portraits' },
      { label: 'Medium', value: 'Low-Light Full Frame' },
      { label: 'Status', value: 'Curated Sample Story' },
    ],
    gallery: [
      {
        asset: STUDIO_ASSETS.finalCtaTwilightCouple,
        layout: 'full',
        caption: 'Quiet embrace beneath candlelit stone arches.',
      },
      {
        asset: STUDIO_ASSETS.weddingMandapEvening,
        layout: 'centered',
        caption: 'Sandstone mandap glowing across still waters.',
      },
    ],
  },
];

export const SIGNATURE_STORIES = [
  {
    projectSlug: 'ananya-and-kabir-udaipur',
    number: '01',
    category: 'Indian Heritage Wedding',
    title: 'Ananya & Kabir, Udaipur',
    caption: 'Gold zari, monsoon breeze, and unguarded laughter beneath sandstone arches.',
    asset: STUDIO_ASSETS.heroIndianWedding,
  },
  {
    projectSlug: 'thar-horizon-twilight-essay',
    number: '02',
    category: 'Pre-Wedding Editorial',
    title: 'Dunes at Dusk, Rajasthan',
    caption: 'Barefoot across windswept ridges where silence becomes part of the frame.',
    asset: STUDIO_ASSETS.preweddingRajasthanDunes,
  },
  {
    projectSlug: 'travertine-silhouettes-campaign',
    number: '03',
    category: 'Fashion Campaign',
    title: 'Monolith & Drape',
    caption: 'Sculpted outerwear and fluid silk measured against classical colonnades.',
    asset: STUDIO_ASSETS.heroFashionCampaign,
  },
  {
    projectSlug: 'tactile-objects-material-studies',
    number: '04',
    category: 'Commercial Still Life',
    title: 'Objects of Permanence',
    caption: 'Honest natural shadows, mineral stone, and tactile luxury craftsmanship.',
    asset: STUDIO_ASSETS.commercialTimepieceMacro,
  },
];
