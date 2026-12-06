import { Link } from 'react-router-dom';
import { ArrowLeft, UtensilsCrossed } from 'lucide-react';
import PageHead from '../components/PageHead';

export default function NotFoundPage() {
  return (
    <>
      <PageHead
        title="Page Not Found"
        description="The page you are looking for could not be found at Engineering Restaurant."
      />
      <section className="min-h-[82vh] flex items-center justify-center bg-[#FAF6F0] pt-24 pb-16 px-4">
        <div className="max-w-lg text-center space-y-5">
          <div className="mx-auto h-16 w-16 rounded-full bg-[#5A1221] text-[#E5B842] flex items-center justify-center shadow-lg">
            <UtensilsCrossed className="h-7 w-7" />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#5A1221]">Error 404</p>
          <h1 className="font-serif-display text-5xl sm:text-6xl font-bold text-[#1C1819]">
            Table Not Found
          </h1>
          <p className="text-sm sm:text-base text-[#5B5254]">
            The page you requested has moved or doesn&apos;t exist. Let&apos;s bring you back to our dining room and menu.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#5A1221] hover:bg-[#3B0A14] text-[#FAF6F0] px-6 py-3 text-sm font-semibold transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-full border border-[#5A1221] text-[#5A1221] hover:bg-[#5A1221] hover:text-[#FAF6F0] px-6 py-3 text-sm font-semibold transition-colors"
            >
              Explore Menu
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
