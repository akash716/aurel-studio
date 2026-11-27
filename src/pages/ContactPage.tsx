import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info, AlertCircle, MessageSquare } from 'lucide-react';
import { SERVICES } from '../data/services';
import { studioConfig } from '../config/studioConfig';
import { InquiryResult, submitInquiry } from '../services/inquiryAdapter';
import { SEO } from '../components/SEO';
import { AnimatedContent } from '../components/MotionPrimitives';

interface FormErrors {
  fullName?: string;
  email?: string;
  service?: string;
  preferredDate?: string;
  location?: string;
  details?: string;
  consent?: string;
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialServiceSlug = searchParams.get('service') || '';

  const matchedService = SERVICES.find((s) => s.slug === initialServiceSlug);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(matchedService ? matchedService.title : SERVICES[0].title);
  const [preferredDate, setPreferredDate] = useState('');
  const [location, setLocation] = useState('');
  const [budget, setBudget] = useState('');
  const [details, setDetails] = useState('');
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<InquiryResult | null>(null);

  useEffect(() => {
    if (matchedService) {
      setService(matchedService.title);
    }
  }, [matchedService]);

  const clearError = (field: keyof FormErrors) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (!service) {
      next.service = 'Please choose a photography discipline.';
    }
    if (!preferredDate) {
      next.preferredDate = 'Please select an approximate or preferred date.';
    }
    if (!location.trim()) {
      next.location = 'Please share the city or venue location.';
    }
    if (!details.trim() || details.trim().length < 15) {
      next.details =
        'Please tell us a little about your celebration, sitting, or brief (at least 15 characters).';
    }
    if (!consent) {
      next.consent = 'Please acknowledge our privacy policy before submitting.';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitInquiry({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        service,
        preferredDate,
        location: location.trim(),
        budget: budget.trim() || undefined,
        details: details.trim(),
        consent,
      });
      setResult(response);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to submit inquiry at this moment. Please reach us directly by email.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappHref = studioConfig.contact.whatsappNumber
    ? `https://wa.me/${studioConfig.contact.whatsappNumber}?text=${encodeURIComponent(
        studioConfig.contact.whatsappPrefill
      )}`
    : '';

  return (
    <>
      <SEO
        title="Book a Session & Contact"
        description="Inquire with AUREL STUDIO regarding weddings, pre-wedding essays, portraits, fashion editorials, and luxury commercial commissions."
      />

      <div className="bg-[#F5F1E9] pt-32 pb-24 text-[#141412] sm:pt-40">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid gap-16 lg:grid-cols-12">
            {/* Left Studio Desk & Concierge Assurance */}
            <AnimatedContent className="lg:col-span-5">
              <p className="text-[11px] font-medium tracking-[0.22em] text-[#A58B63] uppercase">
                {matchedService
                  ? `Commission Inquiry · ${matchedService.shortTitle}`
                  : 'Commissions & Bookings'}
              </p>
              <h1 className="text-section-display mt-4 font-serif font-light text-[#141412]">
                Tell us what you have in <em className="italic">mind.</em>
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-[#77736D]">
                We respond thoughtfully to every inquiry within 48 hours. Share your dates,
                location, and vision—and we will arrange a private studio call or coffee meeting.
              </p>

              {/* Editorial Concierge Assurance */}
              <div className="mt-10 border-t border-[#141412]/12 pt-8">
                <p className="text-[11px] font-medium tracking-[0.18em] text-[#77736D] uppercase">
                  What Happens Next
                </p>
                <ol className="mt-4 space-y-2.5 text-sm text-[#141412]/80">
                  <li className="flex gap-3">
                    <span className="text-xs font-medium text-[#A58B63] tabular-nums">01</span>
                    <span>Availability review &amp; initial response within two business days.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-xs font-medium text-[#A58B63] tabular-nums">02</span>
                    <span>A relaxed video or studio conversation to align on atmosphere.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-xs font-medium text-[#A58B63] tabular-nums">03</span>
                    <span>Custom commission proposal tailored to your schedule.</span>
                  </li>
                </ol>
              </div>

              <div className="mt-10 space-y-6 border-t border-[#141412]/12 pt-8 text-sm">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.18em] text-[#77736D] uppercase">
                    Direct Studio Email
                  </p>
                  <a
                    href={`mailto:${studioConfig.contact.email}`}
                    className="mt-1.5 inline-block font-serif text-2xl text-[#141412] underline decoration-[#141412]/30 underline-offset-4 hover:decoration-[#141412]"
                  >
                    {studioConfig.contact.email}
                  </a>
                </div>

                <div>
                  <p className="text-[11px] font-medium tracking-[0.18em] text-[#77736D] uppercase">
                    Telephone
                  </p>
                  <p className="mt-1 text-[#141412]">{studioConfig.contact.phone}</p>
                </div>

                <div>
                  <p className="text-[11px] font-medium tracking-[0.18em] text-[#77736D] uppercase">
                    WhatsApp Inquiry
                  </p>
                  {whatsappHref ? (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-2 border border-[#141412]/25 px-4 py-2.5 text-xs font-medium tracking-[0.14em] uppercase hover:border-[#141412]"
                    >
                      <MessageSquare className="h-3.5 w-3.5" /> Message on WhatsApp
                    </a>
                  ) : (
                    <p className="mt-1 text-xs text-[#77736D]">
                      WhatsApp integration configurable in{' '}
                      <code className="text-[#141412]">studioConfig.ts</code>.
                    </p>
                  )}
                </div>

                <div className="border-t border-[#141412]/12 pt-6 text-xs text-[#77736D]">
                  <p>{studioConfig.brand.foundedLocation}</p>
                  <p className="mt-1">{studioConfig.brand.availabilityNote}</p>
                </div>
              </div>
            </AnimatedContent>

            {/* Right Serene Editorial Inquiry Form */}
            <div className="lg:col-span-7">
              {result ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="border-t border-b border-[#141412]/15 bg-[#ECE6DA] p-8 sm:p-12"
                >
                  <div className="flex items-center gap-3 text-xs font-medium tracking-[0.18em] text-[#A58B63] uppercase">
                    {result.mode === 'live' ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <Info className="h-4 w-4" />
                    )}
                    <span>
                      {result.mode === 'live'
                        ? 'Inquiry Transmitted'
                        : 'Demo Preview Recorded Locally'}
                    </span>
                  </div>

                  <h2 className="mt-4 font-serif text-3xl font-light text-[#141412] sm:text-4xl">
                    {result.mode === 'live'
                      ? 'Thank you for sharing your story.'
                      : 'Preview inquiry captured (demo mode).'}
                  </h2>

                  <p className="mt-4 text-sm leading-relaxed text-[#141412]/80">
                    {result.message}
                  </p>

                  <dl className="mt-8 grid gap-4 border-t border-b border-[#141412]/12 py-5 text-xs sm:grid-cols-2">
                    <div>
                      <dt className="tracking-[0.14em] text-[#77736D] uppercase">Reference ID</dt>
                      <dd className="mt-1 font-medium text-[#141412] tabular-nums">
                        {result.referenceId}
                      </dd>
                    </div>
                    <div>
                      <dt className="tracking-[0.14em] text-[#77736D] uppercase">
                        Selected Service
                      </dt>
                      <dd className="mt-1 font-medium text-[#141412]">{service}</dd>
                    </div>
                  </dl>

                  {result.mode === 'demo' && (
                    <p className="mt-4 text-xs leading-relaxed text-[#77736D]">
                      To enable live inquiry transmission in production, configure{' '}
                      <code className="text-[#141412]">VITE_INQUIRY_ENDPOINT</code> with your
                      form handler or server webhook.
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setResult(null);
                      setDetails('');
                    }}
                    className="mt-8 border border-[#141412] px-6 py-3 text-xs font-medium tracking-[0.16em] uppercase hover:bg-[#141412] hover:text-[#F5F1E9]"
                  >
                    Submit Another Note
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="border-t border-[#141412]/15 pt-8 lg:border-t-0 lg:border-l lg:border-[#141412]/12 lg:pl-14"
                >
                  {submitError && (
                    <div
                      role="alert"
                      className="mb-6 flex items-start gap-3 border border-red-800/40 bg-red-50 p-4 text-xs text-red-900"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-[11px] font-medium tracking-[0.16em] text-[#141412] uppercase"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          clearError('fullName');
                        }}
                        aria-invalid={Boolean(errors.fullName)}
                        className="mt-2 w-full border-b border-[#141412]/25 bg-transparent py-3 text-sm text-[#141412] focus:border-[#141412] focus:outline-none"
                        placeholder="Your full name"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-red-800">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[11px] font-medium tracking-[0.16em] text-[#141412] uppercase"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          clearError('email');
                        }}
                        aria-invalid={Boolean(errors.email)}
                        className="mt-2 w-full border-b border-[#141412]/25 bg-transparent py-3 text-sm text-[#141412] focus:border-[#141412] focus:outline-none"
                        placeholder="name@domain.com"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-800">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[11px] font-medium tracking-[0.16em] text-[#141412] uppercase"
                      >
                        Phone Number <span className="text-[#77736D]">(Optional)</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="mt-2 w-full border-b border-[#141412]/25 bg-transparent py-3 text-sm text-[#141412] focus:border-[#141412] focus:outline-none"
                        placeholder="+91 ..."
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="service"
                        className="block text-[11px] font-medium tracking-[0.16em] text-[#141412] uppercase"
                      >
                        Photography Service *
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={service}
                        onChange={(e) => {
                          setService(e.target.value);
                          clearError('service');
                        }}
                        className="mt-2 w-full border-b border-[#141412]/25 bg-transparent py-3 text-sm text-[#141412] focus:border-[#141412] focus:outline-none"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="preferredDate"
                        className="block text-[11px] font-medium tracking-[0.16em] text-[#141412] uppercase"
                      >
                        Preferred Date *
                      </label>
                      <input
                        id="preferredDate"
                        name="preferredDate"
                        type="date"
                        required
                        value={preferredDate}
                        onChange={(e) => {
                          setPreferredDate(e.target.value);
                          clearError('preferredDate');
                        }}
                        aria-invalid={Boolean(errors.preferredDate)}
                        className="mt-2 w-full border-b border-[#141412]/25 bg-transparent py-3 text-sm text-[#141412] focus:border-[#141412] focus:outline-none"
                      />
                      {errors.preferredDate && (
                        <p className="mt-1.5 text-xs text-red-800">{errors.preferredDate}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="location"
                        className="block text-[11px] font-medium tracking-[0.16em] text-[#141412] uppercase"
                      >
                        Event or Shoot Location *
                      </label>
                      <input
                        id="location"
                        name="location"
                        type="text"
                        required
                        value={location}
                        onChange={(e) => {
                          setLocation(e.target.value);
                          clearError('location');
                        }}
                        aria-invalid={Boolean(errors.location)}
                        className="mt-2 w-full border-b border-[#141412]/25 bg-transparent py-3 text-sm text-[#141412] focus:border-[#141412] focus:outline-none"
                        placeholder="Udaipur, Mumbai, Florence..."
                      />
                      {errors.location && (
                        <p className="mt-1.5 text-xs text-red-800">{errors.location}</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-7">
                    <label
                      htmlFor="budget"
                      className="block text-[11px] font-medium tracking-[0.16em] text-[#141412] uppercase"
                    >
                      Estimated Budget <span className="text-[#77736D]">(Optional)</span>
                    </label>
                    <input
                      id="budget"
                      name="budget"
                      type="text"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="mt-2 w-full border-b border-[#141412]/25 bg-transparent py-3 text-sm text-[#141412] focus:border-[#141412] focus:outline-none"
                      placeholder="Share your anticipated commission range if helpful"
                    />
                  </div>

                  <div className="mt-7">
                    <label
                      htmlFor="details"
                      className="block text-[11px] font-medium tracking-[0.16em] text-[#141412] uppercase"
                    >
                      Project Details *
                    </label>
                    <textarea
                      id="details"
                      name="details"
                      rows={4}
                      required
                      value={details}
                      onChange={(e) => {
                        setDetails(e.target.value);
                        clearError('details');
                      }}
                      aria-invalid={Boolean(errors.details)}
                      className="mt-2 w-full border-b border-[#141412]/25 bg-transparent py-3 text-sm text-[#141412] focus:border-[#141412] focus:outline-none"
                      placeholder="Tell us about your ceremony days, creative direction, or visual references..."
                    />
                    {errors.details && (
                      <p className="mt-1.5 text-xs text-red-800">{errors.details}</p>
                    )}
                  </div>

                  <div className="mt-7">
                    <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#141412]/80">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => {
                          setConsent(e.target.checked);
                          clearError('consent');
                        }}
                        className="mt-0.5 h-4 w-4 accent-[#141412]"
                      />
                      <span>
                        I agree that AUREL STUDIO may use these details to respond to my inquiry in
                        accordance with the{' '}
                        <Link to="/privacy" className="underline underline-offset-4">
                          Privacy Policy
                        </Link>
                        .
                      </span>
                    </label>
                    {errors.consent && (
                      <p className="mt-1.5 text-xs text-red-800">{errors.consent}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-9 inline-flex w-full items-center justify-center gap-3 border border-[#141412] bg-[#141412] px-9 py-4 text-xs font-medium tracking-[0.18em] text-[#F5F1E9] uppercase transition-colors hover:bg-transparent hover:text-[#141412] disabled:opacity-55 sm:w-auto"
                  >
                    {submitting ? 'Sending Inquiry...' : 'Send Inquiry'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  {!studioConfig.integrations.inquiryEndpoint && (
                    <p className="mt-5 text-[11px] leading-relaxed text-[#77736D]">
                      Preview mode: No live email backend is connected yet; submitting records a
                      local session preview rather than dispatching an external email.
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
