import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { studioConfig } from '../config/studioConfig';
import { CATEGORIES } from '../data/projects';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappHref = studioConfig.contact.whatsappNumber
    ? `https://wa.me/${studioConfig.contact.whatsappNumber}?text=${encodeURIComponent(
        studioConfig.contact.whatsappPrefill
      )}`
    : '';

  return (
    <footer className="bg-[#141412] text-[#F5F1E9]">
      <div className="mx-auto max-w-[1440px] px-6 pt-20 pb-12 sm:px-10 lg:px-14">
        {/* Top editorial grid */}
        <div className="grid gap-12 border-b border-[#F5F1E9]/12 pb-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-[11px] font-medium tracking-[0.2em] text-[#A58B63] uppercase">
              {studioConfig.brand.availabilityNote}
            </p>
            <p className="mt-4 max-w-md font-serif text-3xl leading-snug font-light text-[#F5F1E9] sm:text-4xl">
              {studioConfig.brand.positioning}
            </p>
            <p className="mt-4 text-sm text-[#E5DDD1]/65">
              {studioConfig.brand.foundedLocation}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="text-[11px] font-medium tracking-[0.18em] text-[#77736D] uppercase">
                Navigation
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-[#E5DDD1]/85">
                <li>
                  <Link to="/" className="transition-colors hover:text-[#F5F1E9]">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/work" className="transition-colors hover:text-[#F5F1E9]">
                    Portfolio
                  </Link>
                </li>
                <li>
                  <Link to="/studio" className="transition-colors hover:text-[#F5F1E9]">
                    Studio
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="transition-colors hover:text-[#F5F1E9]">
                    Services
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="transition-colors hover:text-[#F5F1E9]">
                    Book a Session
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-medium tracking-[0.18em] text-[#77736D] uppercase">
                Commissions
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-[#E5DDD1]/85">
                {CATEGORIES.map((cat) => (
                  <li key={cat.slug}>
                    <Link to={cat.route} className="transition-colors hover:text-[#F5F1E9]">
                      {cat.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-[11px] font-medium tracking-[0.18em] text-[#77736D] uppercase">
                Studio Desk
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-[#E5DDD1]/85">
                <li>
                  <a
                    href={`mailto:${studioConfig.contact.email}`}
                    className="break-all transition-colors hover:text-[#F5F1E9]"
                  >
                    {studioConfig.contact.email}
                  </a>
                </li>
                <li className="text-[#E5DDD1]/70">{studioConfig.contact.phone}</li>
                {whatsappHref ? (
                  <li>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[#A58B63]"
                    >
                      WhatsApp Studio Desk
                    </a>
                  </li>
                ) : (
                  <li className="text-xs text-[#77736D]">
                    WhatsApp link configurable in studioConfig
                  </li>
                )}
                {studioConfig.social.isConfigured && studioConfig.social.instagramUrl ? (
                  <li>
                    <a
                      href={studioConfig.social.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[#A58B63]"
                    >
                      Instagram ({studioConfig.social.instagramHandle})
                    </a>
                  </li>
                ) : (
                  <li className="text-xs text-[#77736D]">
                    Instagram ({studioConfig.social.instagramHandle} · sample handle)
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* Oversized Wordmark */}
        <div className="border-b border-[#F5F1E9]/12 py-12 sm:py-16">
          <p className="text-center font-serif text-[clamp(2.5rem,9vw,8.5rem)] leading-none font-light tracking-[0.12em] text-[#F5F1E9] uppercase select-none">
            {studioConfig.brand.name}
          </p>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-[#77736D] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4">
            <span>
              © {new Date().getFullYear()} {studioConfig.brand.name}. All rights reserved.
            </span>
            <span aria-hidden="true">·</span>
            <Link to="/privacy" className="text-[#E5DDD1]/75 transition-colors hover:text-[#F5F1E9]">
              Privacy Policy
            </Link>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 py-2 text-[11px] font-medium tracking-[0.16em] text-[#E5DDD1]/80 uppercase transition-colors hover:text-[#F5F1E9]"
          >
            Back to Top <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
