import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { buildDirectWhatsAppUrl } from '../utils/whatsapp';
import { useToast } from '../context/ToastContext';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    setSubscribed(true);
    setEmail('');
    showToast('Thank you for subscribing to Engineering Restaurant updates! (Demo UI)');
  };

  return (
    <footer className="bg-[#171415] text-[#FAF6F0] border-t border-[#D4A017]/25">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo light />
            <p className="text-sm text-[#D8CFC3] leading-relaxed max-w-sm">
              A warm multi-cuisine dining destination near Cooch Behar Government Engineering College, crafted for unforgettable Indian, Bengali, Tandoori, Biryani, and Indo-Chinese flavors.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={buildDirectWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366]/15 border border-[#25D366]/40 px-4 py-2 text-xs font-semibold text-[#8FF0B2] hover:bg-[#25D366]/25 transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp Order
              </a>
              <a
                href={`tel:${RESTAURANT_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#5A1221] border border-[#D4A017]/30 px-4 py-2 text-xs font-semibold text-[#FAF6F0] hover:bg-[#74192C] transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-[#E5B842]" />
                Call Now
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif-display text-xl font-semibold text-[#E5B842]">Explore</h3>
            <ul className="space-y-2.5 text-sm text-[#D8CFC3]">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Full Menu', to: '/menu' },
                { label: 'Food Gallery', to: '/gallery' },
                { label: 'Contact & Map', to: '/contact' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="hover:text-[#E5B842] transition-colors inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif-display text-xl font-semibold text-[#E5B842]">Visit & Contact</h3>
            <ul className="space-y-3 text-sm text-[#D8CFC3]">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#E5B842] shrink-0 mt-0.5" />
                <span>{RESTAURANT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#E5B842] shrink-0" />
                <a href={`tel:${RESTAURANT_INFO.phoneRaw}`} className="hover:text-[#E5B842] transition-colors">
                  {RESTAURANT_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#E5B842] shrink-0" />
                <a href={`mailto:${RESTAURANT_INFO.email}`} className="hover:text-[#E5B842] transition-colors">
                  {RESTAURANT_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-[#E5B842] shrink-0 mt-0.5" />
                <div>
                  <p>Mon–Fri: 11:00 AM – 10:30 PM</p>
                  <p className="text-xs text-[#A99F94]">Sat–Sun: 11:00 AM – 11:00 PM (Sample)</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif-display text-xl font-semibold text-[#E5B842]">Seasonal Specials</h3>
            <p className="text-sm text-[#D8CFC3]">
              Join our mailing list for weekend biryani specials and festive platter announcements.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <div className="flex items-center rounded-full bg-[#241F21] border border-[#D4A017]/30 p-1 focus-within:border-[#E5B842]">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Email address for newsletter"
                  className="bg-transparent text-sm text-[#FAF6F0] placeholder:text-[#988F86] px-3.5 py-2 flex-1 min-w-0 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="rounded-full bg-[#D4A017] hover:bg-[#E5B842] text-[#171415] p-2.5 transition-colors cursor-pointer shrink-0"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
              {subscribed && (
                <p className="text-xs text-[#8FF0B2]">
                  Subscribed! (Preview newsletter confirmation — no emails are sent automatically.)
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A99F94]">
          <p>© {new Date().getFullYear()} ENGINEERING RESTAURANT, Cooch Behar. All rights reserved.</p>
          <p>Dishari Club • Near Cooch Behar Government Engineering College</p>
        </div>
      </div>
    </footer>
  );
}
