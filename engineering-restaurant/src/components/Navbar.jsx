import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, Phone } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { RESTAURANT } from '../data/restaurant';
import { useCart } from '../context/CartContext';
import CartSidebar from './CartSidebar';
import Toast from './Toast';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showToast, setShowToast] = useState(null);
  const location = useLocation();
  const { itemCount, openCart } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleOrderClick = () => {
    openCart();
    setShowToast({ message: 'Cart opened', type: 'success' });
    setTimeout(() => setShowToast(null), 2000);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-cream shadow-lg border-b border-charcoal-100'
            : 'bg-cream/95 backdrop-blur-sm'
        }`}
      >
        <div className="section-padding py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-burgundy-800 flex items-center justify-center">
                <span className="text-white font-bold text-lg">ER</span>
              </div>
              <div className="hidden md:block">
                <h1 className="text-lg font-bold text-charcoal">
                  Engineering Restaurant
                </h1>
                <p className="text-xs text-gold">Premium Dining Experience</p>
              </div>
            </Link>

            <div className="hidden lg:flex items-center gap-1">
              <Link
                to="/"
                className="px-4 py-2 rounded-full font-medium text-charcoal hover:bg-burgundy-50 transition-colors"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="px-4 py-2 rounded-full font-medium text-charcoal hover:bg-burgundy-50 transition-colors"
              >
                About
              </Link>
              <Link
                to="/menu"
                className="px-4 py-2 rounded-full font-medium text-charcoal hover:bg-burgundy-50 transition-colors"
              >
                Menu
              </Link>
              <Link
                to="/gallery"
                className="px-4 py-2 rounded-full font-medium text-charcoal hover:bg-burgundy-50 transition-colors"
              >
                Gallery
              </Link>
              <Link
                to="/contact"
                className="px-4 py-2 rounded-full font-medium text-charcoal hover:bg-burgundy-50 transition-colors"
              >
                Contact
              </Link>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleOrderClick}
                className="hidden sm:inline-flex items-center gap-2 rounded-full bg-burgundy-800 px-5 py-2.5 font-semibold text-white transition-all hover:bg-burgundy-700 hover:shadow-lg hover:shadow-burgundy-800/30 hover:-translate-y-0.5"
              >
                <ShoppingBag size={16} />
                Order Now
                {itemCount > 0 && (
                  <span className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-gold text-xs font-bold text-charcoal">
                    {itemCount}
                  </span>
                )}
              </button>

              <button
                onClick={handleOrderClick}
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-burgundy-50 text-burgundy-800 hover:bg-burgundy-100 transition-colors"
              >
                <ShoppingBag size={20} />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-gold text-xs font-bold text-charcoal">
                    {itemCount}
                  </span>
                )}
              </button>

              <button
                onClick={toggleMenu}
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-charcoal hover:bg-charcoal-50 transition-colors"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {isOpen && (
            <div className="lg:hidden mt-4 space-y-1 pb-4 border-t border-charcoal-100 pt-4">
              <Link
                to="/"
                className="block w-full px-4 py-3 rounded-lg font-medium text-charcoal hover:bg-burgundy-50 transition-colors"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="block w-full px-4 py-3 rounded-lg font-medium text-charcoal hover:bg-burgundy-50 transition-colors"
              >
                About
              </Link>
              <Link
                to="/menu"
                className="block w-full px-4 py-3 rounded-lg font-medium text-charcoal hover:bg-burgundy-50 transition-colors"
              >
                Menu
              </Link>
              <Link
                to="/gallery"
                className="block w-full px-4 py-3 rounded-lg font-medium text-charcoal hover:bg-burgundy-50 transition-colors"
              >
                Gallery
              </Link>
              <Link
                to="/contact"
                className="block w-full px-4 py-3 rounded-lg font-medium text-charcoal hover:bg-burgundy-50 transition-colors"
              >
                Contact
              </Link>
              <button
                onClick={handleOrderClick}
                className="w-full mt-2 rounded-full bg-burgundy-800 px-5 py-3 font-semibold text-white hover:bg-burgundy-700 transition-all"
              >
                Order Now
              </button>
            </div>
          )}
        </div>
      </nav>

      <CartSidebar />
      {showToast && <Toast {...showToast} />}
    </>
  );
};

export default Navbar;