# AUREL STUDIO — Luxury Photography & Visual Storytelling

An editorial photography studio web application built with React, TypeScript, Tailwind CSS, Motion, React Router, and Lenis.

## Architecture

- `src/config/studioConfig.ts` — Central configuration for studio brand copy, contact information, WhatsApp/Instagram URLs, pricing visibility, analytics hooks, and integration endpoints.
- `src/data/assets.ts` — Central photographic asset manifest with orientations, alt text, and captions.
- `src/data/projects.ts` — Portfolio stories across Weddings, Pre-Weddings, Portraits & Lifestyle, Fashion & Editorial, and Commercial & Product.
- `src/data/services.ts` — Core photography services, deliverables, and configurable quote labels.
- `src/data/journal.ts` — Long-form editorial essays.
- `src/data/testimonials.ts` & `src/data/team.ts` — Clearly labeled sample testimonials and studio roster profiles ready to be replaced with live studio details.
- `src/services/inquiryAdapter.ts` — Booking submission adapter supporting a configurable `VITE_INQUIRY_ENDPOINT` webhook/API and a transparent local demo preview mode when no backend endpoint is configured.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Type Check

```bash
npm run lint
npm run build
```

## Customizing Content & Replacing Images

1. Update brand, contact, WhatsApp, and social links inside `src/config/studioConfig.ts`.
2. Replace or extend photography paths inside `src/data/assets.ts` and `src/data/projects.ts`.
3. Set `VITE_INQUIRY_ENDPOINT` in your environment to connect the booking form to a live server endpoint or form service.
4. Update sample testimonials in `src/data/testimonials.ts` and sample team profiles in `src/data/team.ts`, then set `sampleContentNotice` flags in `studioConfig.ts` to `false`.
