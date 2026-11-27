import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { studioConfig } from '../config/studioConfig';

export function PrivacyPage() {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description="Privacy, client gallery confidentiality, and inquiry data handling practices for AUREL STUDIO."
      />

      <div className="bg-[#F5F1E9] pt-32 pb-24 text-[#141412] sm:pt-40">
        <div className="mx-auto max-w-[820px] px-6 sm:px-10">
          <p className="text-[11px] font-medium tracking-[0.22em] text-[#A58B63] uppercase">
            Legal &amp; Confidentiality
          </p>
          <h1 className="mt-4 font-serif text-4xl font-light sm:text-6xl">Privacy Policy</h1>
          <p className="mt-4 text-xs tracking-[0.1em] text-[#77736D] uppercase">
            Effective 2026 · {studioConfig.brand.name}
          </p>

          <div className="mt-12 space-y-10 border-t border-[#141412]/12 pt-10 text-sm leading-[1.85] text-[#141412]/85 sm:text-base">
            <section>
              <h2 className="font-serif text-2xl font-normal text-[#141412]">
                1. Inquiry Information
              </h2>
              <p className="mt-3">
                Information submitted through our booking form—including your name, email address,
                phone number, preferred dates, and location—is used solely to evaluate studio
                availability and prepare a tailored commission proposal. We never sell or share
                client contact details with third-party marketers.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-[#141412]">
                2. Photographic Archives &amp; Private Galleries
              </h2>
              <p className="mt-3">
                Client discretion is foundational to our practice. Private wedding, portrait, and
                unreleased campaign archives remain confidential unless explicit publication consent
                is mutually agreed upon in writing.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-[#141412]">
                3. Analytics &amp; Cookies
              </h2>
              <p className="mt-3">
                This site uses lightweight browser session storage solely to remember whether the
                opening curtain sequence has played during your visit. Optional search or analytics
                telemetry is inactive unless explicitly configured by the studio owner.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-[#141412]">
                4. Contact &amp; Data Requests
              </h2>
              <p className="mt-3">
                To update or remove inquiry correspondence, please write to{' '}
                <a
                  href={`mailto:${studioConfig.contact.email}`}
                  className="underline underline-offset-4"
                >
                  {studioConfig.contact.email}
                </a>{' '}
                or visit our{' '}
                <Link to="/contact" className="underline underline-offset-4">
                  Contact Page
                </Link>
                .
              </p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
