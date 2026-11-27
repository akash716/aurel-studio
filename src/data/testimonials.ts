import { STUDIO_ASSETS, AssetEntry } from './assets';

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  context: string;
  asset: AssetEntry;
  isSample: boolean;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'sample-1',
    quote:
      'Walking through our wedding album feels like stepping back into the quiet breath of the courtyard—nothing felt staged, yet every glance and texture looks timeless.',
    author: 'Ananya & Kabir (Sample Client Note)',
    context: 'Three-Day Udaipur Celebration · Curated Demo Entry',
    asset: STUDIO_ASSETS.weddingBridalDetail,
    isSample: true,
  },
  {
    id: 'sample-2',
    quote:
      'They understood our garments before lifting a camera. Every shadow across the travertine felt intentional, calm, and unmistakably true to our house aesthetic.',
    author: 'Creative Director, Atelier Verre (Sample Client Note)',
    context: 'Autumn Fashion Campaign · Curated Demo Entry',
    asset: STUDIO_ASSETS.fashionDrapedSilk,
    isSample: true,
  },
  {
    id: 'sample-3',
    quote:
      'For the first time in front of a lens, there was zero rush. Just quiet daylight, honest conversation, and portraits I know my children will keep forever.',
    author: 'Nandini R. (Sample Client Note)',
    context: 'Natural-Light Studio Portrait · Curated Demo Entry',
    asset: STUDIO_ASSETS.portraitWarmEditorial,
    isSample: true,
  },
];
