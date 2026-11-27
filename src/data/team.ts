import { STUDIO_ASSETS, AssetEntry } from './assets';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  asset: AssetEntry;
  isSample: boolean;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'arjun-mehta-sample',
    name: 'Aarav Kulkarni (Sample Profile)',
    role: 'Founder & Lead Visual Storyteller',
    bio: 'Sample biography: Trained in documentary photojournalism and architectural visual arts, leading intimate wedding commissions and editorial portraiture across India and Europe.',
    asset: STUDIO_ASSETS.studioBehindTheLens,
    isSample: true,
  },
  {
    id: 'claire-sen-sample',
    name: 'Elena Sen (Sample Profile)',
    role: 'Art Director & Fashion Lead',
    bio: 'Sample biography: Oversees creative direction, tactile set curation, and natural-light fashion campaigns with a focus on textile provenance and minimalist composition.',
    asset: STUDIO_ASSETS.heroEditorialPortrait,
    isSample: true,
  },
  {
    id: 'rohan-kapoor-sample',
    name: 'Rohan Iyer (Sample Profile)',
    role: 'Archival Colorist & Still-Life Specialist',
    bio: 'Sample biography: Guides film-inspired color calibration, luxury commercial still-life lighting, and museum-grade linen monograph production.',
    asset: STUDIO_ASSETS.journalContactSheet,
    isSample: true,
  },
];

export interface ExperienceStep {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export const STUDIO_EXPERIENCE_STEPS: ExperienceStep[] = [
  {
    number: '01',
    title: "Let's Connect",
    description:
      'Share your dates, venue, or creative vision through a simple conversation—never a rigid automated quote machine.',
    detail: 'Initial studio call or in-person coffee meeting',
  },
  {
    number: '02',
    title: 'Creative Planning',
    description:
      'We study your architectural light, wardrobe tones, ceremony timeline, or campaign moodboard so nothing feels rushed on the day.',
    detail: 'Light mapping, visual treatment & schedule curation',
  },
  {
    number: '03',
    title: 'The Experience',
    description:
      'Calm presence behind the lens. Gentle direction when helpful, invisible observation when unscripted emotion takes the lead.',
    detail: 'Digital & analog capture with unhurried pacing',
  },
  {
    number: '04',
    title: 'Your Story, Delivered',
    description:
      'Hand-sequenced private online gallery, timeless tonal grading, and optional linen-bound heirloom monographs crafted to outlast trends.',
    detail: 'Archival delivery & fine-art print finishing',
  },
];
