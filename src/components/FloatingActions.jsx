import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { buildDirectWhatsAppUrl } from '../utils/whatsapp';

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="h-11 w-11 rounded-full bg-[#171415] text-[#E5B842] border border-[#D4A017]/40 shadow-lg flex items-center justify-center hover:bg-[#5A1221] hover:text-[#FAF6F0] transition-colors cursor-pointer"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={buildDirectWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1EB958] text-white px-4 py-3 shadow-[0_10px_25px_rgba(37,211,102,0.35)] transition-all"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline text-xs font-bold tracking-wide">WhatsApp Order</span>
      </a>
    </div>
  );
}
