export interface StudioConfig {
  brand: {
    name: string;
    shortName: string;
    tagline: string;
    positioning: string;
    foundedLocation: string;
    availabilityNote: string;
  };
  contact: {
    email: string;
    phone: string;
    whatsappNumber: string; // Digits only with country code when configured, e.g. "919800000000"
    whatsappPrefill: string;
    studioCity: string;
    isSampleContact: boolean;
  };
  social: {
    instagramHandle: string;
    instagramUrl: string; // Leave empty to mark/hide unavailable live feed
    isConfigured: boolean;
  };
  pricing: {
    showIndicativeStartingRanges: boolean;
    currencyNote: string;
    defaultLabel: string;
  };
  analytics: {
    googleAnalyticsId: string; // Set via VITE_GA_MEASUREMENT_ID in production
    searchConsoleVerification: string;
  };
  integrations: {
    inquiryEndpoint: string; // Set via VITE_INQUIRY_ENDPOINT for live Formspree/Resend/API submission
    clientGalleryPortalUrl: string; // Optional external Pic-Time / Pixieset / future private portal URL
  };
  sampleContentNotice: {
    testimonialsAreSample: boolean;
    teamIsSample: boolean;
  };
}

export const studioConfig: StudioConfig = {
  brand: {
    name: 'AUREL STUDIO',
    shortName: 'AUREL',
    tagline: 'Art in every frame.',
    positioning:
      'An independent luxury photography and visual storytelling studio capturing weddings, portraits, fashion editorials, and commercial campaigns.',
    foundedLocation: 'Mumbai & Udaipur · Available Worldwide',
    availabilityNote: 'Accepting commissions for 2026 — 2027',
  },
  contact: {
    email: 'studio@aurelstudio.example',
    phone: '+91 00000 00000 (Sample Studio Line)',
    whatsappNumber: '',
    whatsappPrefill: 'Hello AUREL STUDIO, I would like to inquire about a photography commission.',
    studioCity: 'Mumbai · Udaipur · International Commissions',
    isSampleContact: true,
  },
  social: {
    instagramHandle: '@aurelstudio.editorial',
    instagramUrl: '',
    isConfigured: false,
  },
  pricing: {
    showIndicativeStartingRanges: false,
    currencyNote: 'Custom commissions tailored by scope, travel, and deliverables.',
    defaultLabel: 'Request a Quote',
  },
  analytics: {
    googleAnalyticsId: import.meta.env.VITE_GA_MEASUREMENT_ID || '',
    searchConsoleVerification: '',
  },
  integrations: {
    inquiryEndpoint: import.meta.env.VITE_INQUIRY_ENDPOINT || '',
    clientGalleryPortalUrl: '',
  },
  sampleContentNotice: {
    testimonialsAreSample: true,
    teamIsSample: true,
  },
};
