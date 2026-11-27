import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEO } from '../components/SEO';

export function NotFoundPage() {
  return (
    <>
      <SEO
        title="Page Not Found"
        description="The requested page could not be found in the AUREL STUDIO archive."
      />
      <section className="flex min-h-[78vh] items-center justify-center bg-[#F5F1E9] px-6 pt-28 pb-20 text-center text-[#141412]">
        <div className="max-w-xl">
          <p className="text-xs font-medium tracking-[0.22em] text-[#A58B63] uppercase tabular-nums">
            404 · Uncatalogued Frame
          </p>
          <h1 className="mt-4 font-serif text-5xl font-light sm:text-7xl">
            This frame has not been <em className="italic">exposed.</em>
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-[#77736D] sm:text-base">
            The route you followed does not exist or may have been moved within the archive.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 border border-[#141412] bg-[#141412] px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#F5F1E9] uppercase hover:bg-transparent hover:text-[#141412]"
            >
              Return Home <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/work"
              className="border border-[#141412]/30 px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#141412] uppercase hover:border-[#141412]"
            >
              Browse Portfolio
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
