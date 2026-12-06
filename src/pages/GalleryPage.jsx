import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import PageHead from '../components/PageHead';
import { GALLERY_ITEMS } from '../data/restaurantData';

const GALLERY_CATEGORIES = [
  'All',
  'Restaurant Interior',
  'Restaurant Exterior',
  'Indian Cuisine',
  'Chinese Dishes',
  'Biryani',
  'Starters',
  'Desserts',
  'Beverages',
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const visibleItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIdx === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev + 1) % visibleItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) => (prev - 1 + visibleItems.length) % visibleItems.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, visibleItems.length]);

  const activePhoto = lightboxIdx !== null ? visibleItems[lightboxIdx] : null;

  return (
    <>
      <PageHead
        title="Food Gallery"
        description="Browse photos of Engineering Restaurant's interior, exterior, Indian cuisine, Biryani, Tandoori starters, Indo-Chinese dishes, desserts, and beverages."
      />

      <section className="pt-28 pb-12 sm:pt-36 sm:pb-16 bg-[#171415] text-[#FAF6F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#E5B842]">
            Visual Showcase
          </span>
          <h1 className="font-serif-display text-4xl sm:text-6xl font-bold">
            Inside Our Kitchen &amp; Dining Hall
          </h1>
          <p className="text-sm sm:text-base text-[#D8CFC3] max-w-2xl">
            Explore our ambiance and culinary creations. Click any photograph to inspect it in full-screen lightbox view.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-14 bg-[#FAF6F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIdx(null);
                }}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#5A1221] text-[#FAF6F0] border-[#5A1221]'
                    : 'bg-white text-[#463C3E] border-[#D9CBB8] hover:border-[#5A1221]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                onClick={() => setLightboxIdx(idx)}
                className="group text-left rounded-3xl overflow-hidden bg-white border border-[#E5DAC8] shadow-2xs hover:shadow-xl transition-all cursor-pointer"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#171415]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171415]/80 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                  <span className="absolute top-3.5 left-3.5 rounded-full bg-[#171415]/80 backdrop-blur-xs text-[#E5B842] border border-[#D4A017]/30 px-3 py-1 text-[11px] font-semibold">
                    {item.category}
                  </span>

                  <span className="absolute top-3.5 right-3.5 h-9 w-9 rounded-full bg-white/15 backdrop-blur-xs text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Expand className="h-4 w-4" />
                  </span>

                  <div className="absolute bottom-4 left-4 right-4 text-[#FAF6F0]">
                    <h2 className="font-serif-display text-2xl font-bold leading-tight">
                      {item.title}
                    </h2>
                    <p className="text-xs text-[#E5DDD3] mt-1 line-clamp-2">{item.caption}</p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#171415]/92 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            onClick={() => setLightboxIdx(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-[#221D1F] rounded-3xl overflow-hidden border border-[#D4A017]/35 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-10 h-10 w-10 rounded-full bg-[#171415]/80 text-[#FAF6F0] hover:text-[#E5B842] flex items-center justify-center cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative bg-[#171415] max-h-[70vh] flex items-center justify-center overflow-hidden">
                <img
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  className="max-h-[70vh] w-full object-contain"
                />

                {visibleItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx(
                          (prev) => (prev - 1 + visibleItems.length) % visibleItems.length
                        )
                      }
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[#171415]/80 text-[#FAF6F0] hover:text-[#E5B842] flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx((prev) => (prev + 1) % visibleItems.length)}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[#171415]/80 text-[#FAF6F0] hover:text-[#E5B842] flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-5 sm:p-6 text-[#FAF6F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#E5B842]">
                    {activePhoto.category}
                  </span>
                  <h3 className="font-serif-display text-2xl font-bold mt-0.5">
                    {activePhoto.title}
                  </h3>
                  <p className="text-sm text-[#D8CFC3] mt-1">{activePhoto.caption}</p>
                </div>
                <span className="text-xs text-[#A99F94] shrink-0">
                  {lightboxIdx + 1} / {visibleItems.length}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
