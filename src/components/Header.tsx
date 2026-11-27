import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { studioConfig } from '../config/studioConfig';
import { MobileMenu } from './MobileMenu';

const NAV_LINKS = [
  { label: 'Work', to: '/work' },
  { label: 'Studio', to: '/studio' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Pages that start with a dark full-bleed hero image behind the header
  const isDarkHeroRoute = pathname === '/' || pathname.startsWith('/work/');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const useLightText = isDarkHeroRoute && !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#141412]/10 bg-[#F5F1E9]/95 py-3.5 text-[#141412] backdrop-blur-md'
            : useLightText
              ? 'bg-gradient-to-b from-[#141412]/55 to-transparent py-5 text-[#F5F1E9]'
              : 'border-b border-[#141412]/8 bg-[#F5F1E9]/90 py-4 text-[#141412] backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-6 sm:px-10 lg:px-14">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="font-serif text-lg font-medium tracking-[0.2em] whitespace-nowrap shrink-0 uppercase transition-opacity hover:opacity-80 sm:text-xl"
          >
            {studioConfig.brand.name}
          </Link>

          {/* Zone 2: Concise single-line desktop navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.to ||
                (item.to === '/work' &&
                  ['/weddings', '/pre-weddings', '/portraits', '/fashion', '/commercial'].some(
                    (prefix) => pathname.startsWith(prefix)
                  ));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`group relative py-1 text-[13px] font-medium tracking-[0.1em] whitespace-nowrap shrink-0 uppercase transition-colors ${
                    active
                      ? useLightText
                        ? 'text-[#F5F1E9]'
                        : 'text-[#141412]'
                      : useLightText
                        ? 'text-[#F5F1E9]/80 hover:text-[#F5F1E9]'
                        : 'text-[#141412]/70 hover:text-[#141412]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute right-0 bottom-0 left-0 h-[1px] origin-left transition-transform duration-300 ${
                      useLightText ? 'bg-[#F5F1E9]' : 'bg-[#141412]'
                    } ${active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action + mobile menu button */}
          <div className="flex items-center gap-4 shrink-0">
            <Link
              to="/contact"
              className={`hidden items-center justify-center border px-5 py-2.5 text-[12px] font-medium tracking-[0.12em] whitespace-nowrap shrink-0 uppercase transition-all duration-200 sm:inline-flex ${
                useLightText
                  ? 'border-[#F5F1E9]/45 text-[#F5F1E9] hover:border-[#F5F1E9] hover:bg-[#F5F1E9] hover:text-[#141412]'
                  : 'border-[#141412] bg-[#141412] text-[#F5F1E9] hover:bg-transparent hover:text-[#141412]'
              }`}
            >
              Book a Session
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center transition-opacity hover:opacity-70 lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
