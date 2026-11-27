import { studioConfig } from '../config/studioConfig';

export interface InquiryPayload {
  fullName: string;
  email: string;
  phone?: string;
  service: string;
  preferredDate: string;
  location: string;
  budget?: string;
  details: string;
  consent: boolean;
}

export interface InquiryResult {
  ok: boolean;
  mode: 'live' | 'demo';
  referenceId: string;
  submittedAt: string;
  message: string;
}

export async function submitInquiry(payload: InquiryPayload): Promise<InquiryResult> {
  const endpoint = studioConfig.integrations.inquiryEndpoint;
  const referenceId = `AUR-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const submittedAt = new Date().toISOString();

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        referenceId,
        submittedAt,
        studio: studioConfig.brand.name,
      }),
    });

    if (!response.ok) {
      throw new Error(`Submission endpoint responded with status ${response.status}`);
    }

    return {
      ok: true,
      mode: 'live',
      referenceId,
      submittedAt,
      message: 'Your inquiry has been transmitted to AUREL STUDIO.',
    };
  }

  // Honest, transparent preview/demo adapter when no external backend endpoint is configured
  await new Promise((resolve) => setTimeout(resolve, 650));

  try {
    const existingRaw = sessionStorage.getItem('aurel_demo_inquiries');
    const existing = existingRaw ? (JSON.parse(existingRaw) as unknown[]) : [];
    existing.unshift({ ...payload, referenceId, submittedAt });
    sessionStorage.setItem('aurel_demo_inquiries', JSON.stringify(existing.slice(0, 10)));
  } catch {
    // Ignore storage errors in restricted browsing modes
  }

  return {
    ok: true,
    mode: 'demo',
    referenceId,
    submittedAt,
    message:
      'Demo preview recorded locally — no live email was dispatched because VITE_INQUIRY_ENDPOINT is not configured yet.',
  };
}
