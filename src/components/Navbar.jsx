import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ShoppingBag, Phone } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useCart } from '../context/CartContext';
import { RESTAURANT_INFO } from '../data/restaurantData';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Menu', to: '/menu' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems, openCart } = useCart();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isHomeTop = pathname === '/' && !scrolled;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        isHomeTop
          ? 'bg-gradient-to-b from-[#171415]/85 via-[#171415]/50 to-transparent py-4'
          : 'bg-[#FAF6F0]/95 backdrop-blur-md shadow-[0_4px_24px_rgba(28,24,25,0.08)] border-b border-[#E5DAC8] py-3'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <Link to="/" aria-label="Engineering Restaurant Home" className="shrink-0">
          <BrandLogo light={isHomeTop} />
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative text-sm font-semibold tracking-wide transition-colors py-1 ${
                  isHomeTop
                    ? isActive
                      ? 'text-[#E5B842]'
                      : 'text-[#FAF6F0]/90 hover:text-[#E5B842]'
                    : isActive
                      ? 'text-[#5A1221]'
                      : 'text-[#2B2426] hover:text-[#5A1221]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full ${
                        isHomeTop ? 'bg-[#E5B842]' : 'bg-[#5A1221]'
                      }`}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href={`tel:${RESTAURANT_INFO.phoneRaw}`}
            className={`hidden xl:inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-full border transition-colors ${
              isHomeTop
                ? 'border-[#FAF6F0]/25 text-[#FAF6F0]/90 hover:border-[#E5B842] hover:text-[#E5B842]'
                : 'border-[#D9CBB8] text-[#463C3E] hover:border-[#5A1221] hover:text-[#5A1221]'
            }`}
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{RESTAURANT_INFO.phone}</span>
          </a>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Open cart (${totalItems} items)`}
            className={`relative inline-flex items-center justify-center rounded-full p-2.5 border transition-all cursor-pointer ${
              isHomeTop
                ? 'border-[#FAF6F0]/25 bg-[#171415]/40 text-[#FAF6F0] hover:border-[#E5B842]'
                : 'border-[#D9CBB8] bg-white text-[#1C1819] hover:border-[#5A1221]'
            }`}
          >
            <ShoppingBag className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-[#D4A017] text-[#171415] text-[11px] font-bold flex items-center justify-center shadow">
                {totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={openCart}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#5A1221] hover:bg-[#3B0A14] text-[#FAF6F0] text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2.5 shadow-md transition-all cursor-pointer border border-[#D4A017]/30"
          >
            <span>Order Now</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className={`lg:hidden inline-flex items-center justify-center rounded-full p-2.5 border transition-colors cursor-pointer ${
              isHomeTop
                ? 'border-[#FAF6F0]/30 text-[#FAF6F0] bg-[#171415]/40'
                : 'border-[#D9CBB8] text-[#1C1819] bg-white'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-[#FAF6F0] border-t border-[#E5DAC8] shadow-xl"
          >
            <div className="px-4 py-5 space-y-2">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#5A1221] text-[#FAF6F0]'
                        : 'text-[#1C1819] hover:bg-[#EFE7DA]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="pt-3 border-t border-[#E5DAC8] grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openCart();
                  }}
                  className="w-full rounded-xl bg-[#5A1221] text-[#FAF6F0] py-3 text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Order Now ({totalItems})
                </button>
                <a
                  href={`tel:${RESTAURANT_INFO.phoneRaw}`}
                  className="w-full rounded-xl border border-[#5A1221]/30 text-[#5A1221] py-3 text-sm font-semibold flex items-center justify-center gap-2"
                >
                  <Phone className="h-4 w-4" />
                  Call Us
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
