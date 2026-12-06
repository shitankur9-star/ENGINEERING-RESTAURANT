import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  MessageCircle,
  Sparkles,
  Star,
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  UtensilsCrossed,
  Award,
  HeartHandshake,
  Navigation,
} from 'lucide-react';
import PageHead from '../components/PageHead';
import Reveal from '../components/Reveal';
import MenuCard from '../components/MenuCard';
import ReservationSection from '../components/ReservationSection';
import { MENU_ITEMS } from '../data/menuData';
import {
  HIGHLIGHTS,
  RESTAURANT_INFO,
  SPECIAL_OFFERS,
  TESTIMONIALS,
  WHY_CHOOSE_US,
} from '../data/restaurantData';
import { buildDirectWhatsAppUrl } from '../utils/whatsapp';
import { useCart } from '../context/CartContext';

const POPULAR_IDS = [
  'rice-chicken-dum-biryani',
  'nonveg-chicken-kosha',
  'veg-paneer-butter-masala',
  'starter-tandoori-chicken',
  'chinese-chicken-hakka-noodles',
  'dessert-gulab-jamun',
];

const PILLAR_ICONS = [UtensilsCrossed, ShieldCheck, MapPin, HeartHandshake];

export default function HomePage() {
  const { openCart } = useCart();
  const popularDishes = MENU_ITEMS.filter((item) => POPULAR_IDS.includes(item.id));

  return (
    <>
      <PageHead
        title="Good Food. Great Taste. Unforgettable Moments."
        description="ENGINEERING RESTAURANT at Dishari Club, Near Cooch Behar Government Engineering College. Authentic Indian, Bengali, Tandoori, Biryani, and Chinese dining."
      />

      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-[92vh] flex items-center bg-[#171415] text-[#FAF6F0] pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden">
        {/* Ambient Radial Glows */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_left,rgba(90,18,33,0.75)_0%,transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(212,160,23,0.16)_0%,transparent_50%)]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 space-y-7">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2 rounded-full border border-[#D4A017]/40 bg-[#5A1221]/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5B842]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Dishari Club • Near CGEC, Cooch Behar</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="font-serif-display text-4xl sm:text-6xl xl:text-[66px] font-bold leading-[1.06] tracking-tight"
              >
                Good Food. Great Taste.{' '}
                <span className="text-[#E5B842] italic font-semibold">Unforgettable Moments.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16 }}
                className="text-base sm:text-lg text-[#DED4C8] max-w-2xl leading-relaxed"
              >
                Welcome to <strong className="text-[#FAF6F0]">ENGINEERING RESTAURANT</strong> — Cooch Behar&apos;s multi-cuisine dining destination crafted for rich Bengali delicacies, charcoal-smoked tandoori platters, aromatic handi biryani, and sizzling Indo-Chinese classics.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24 }}
                className="flex flex-wrap items-center gap-3.5 pt-1"
              >
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D4A017] hover:bg-[#E5B842] text-[#171415] px-7 py-3.5 text-sm font-bold shadow-[0_10px_28px_rgba(212,160,23,0.3)] transition-all"
                >
                  <span>Explore Our Menu</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href={buildDirectWhatsAppUrl(
                    'Hello ENGINEERING RESTAURANT, I would like to place a food order.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#5A1221] hover:bg-[#74192C] text-[#FAF6F0] border border-[#D4A017]/40 px-7 py-3.5 text-sm font-semibold transition-all"
                >
                  <MessageCircle className="h-4 w-4 text-[#E5B842]" />
                  <span>Order on WhatsApp</span>
                </a>

                <a
                  href="#reservation"
                  className="inline-flex items-center gap-2 rounded-full border border-[#FAF6F0]/25 hover:border-[#E5B842] text-[#FAF6F0] px-6 py-3.5 text-sm font-semibold transition-colors"
                >
                  Reserve Table
                </a>
              </motion.div>

              {/* Quick Info Strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/10 text-xs text-[#D8CFC3]"
              >
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-[#E5B842] shrink-0" />
                  <span>Open Daily: 11:00 AM – 10:30 PM</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#E5B842] shrink-0" />
                  <span>{RESTAURANT_INFO.phone}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-[#E5B842] shrink-0" />
                  <span>Dishari Club, Near CGEC</span>
                </div>
              </motion.div>
            </div>

            {/* Hero Visual Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Gold Decorative Offset Frame */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[2rem] border border-[#D4A017]/35 translate-x-2 translate-y-2 pointer-events-none"
                />

                <div className="relative overflow-hidden rounded-[2rem] bg-[#241E20] border border-[#D4A017]/40 shadow-2xl aspect-[4/4.4]">
                  <img
                    src="/images/hero-feast.jpg"
                    alt="Signature multi-cuisine feast at Engineering Restaurant"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171415]/85 via-transparent to-transparent" />

                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                    <div>
                      <span className="inline-block text-[10px] font-bold uppercase tracking-[0.22em] text-[#E5B842]">
                        Multi-Cuisine Kitchen
                      </span>
                      <p className="font-serif-display text-2xl font-bold text-[#FAF6F0]">
                        Indian • Tandoor • Biryani • Chinese
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={openCart}
                      className="shrink-0 rounded-full bg-[#D4A017] text-[#171415] px-4 py-2 text-xs font-bold hover:bg-[#E5B842] transition-colors cursor-pointer"
                    >
                      Quick Order
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= HIGHLIGHTS BAR ================= */}
      <section className="bg-[#5A1221] text-[#FAF6F0] border-y border-[#D4A017]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {HIGHLIGHTS.map((item, idx) => (
              <Reveal key={item.label} delay={idx * 0.06} className="space-y-1.5">
                <span className="font-serif-display text-4xl font-bold text-[#E5B842] block">
                  {item.number}
                </span>
                <h2 className="text-base font-bold text-[#FAF6F0]">{item.label}</h2>
                <p className="text-xs text-[#E8DDD0]/85 leading-relaxed">{item.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= POPULAR DISHES ================= */}
      <section className="py-16 sm:py-24 bg-[#FAF6F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#5A1221]">
                Guest Favorites
              </span>
              <h2 className="font-serif-display text-4xl sm:text-5xl font-bold text-[#1C1819]">
                Popular Dishes From Our Kitchen
              </h2>
              <p className="text-sm sm:text-base text-[#5B5254]">
                Handpicked signature favorites from our 85-dish menu. Add straight to your cart and order effortlessly on WhatsApp.
              </p>
            </div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-full border border-[#5A1221] text-[#5A1221] hover:bg-[#5A1221] hover:text-[#FAF6F0] px-6 py-3 text-sm font-semibold transition-colors self-start md:self-auto"
            >
              <span>View Complete 85-Item Menu</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularDishes.map((dish) => (
              <MenuCard key={dish.id} item={dish} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= SPECIAL OFFERS ================= */}
      <section className="py-16 sm:py-24 bg-[#F3ECE1] border-y border-[#E5DAC8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#5A1221]">
              Curated Value
            </span>
            <h2 className="font-serif-display text-4xl sm:text-5xl font-bold text-[#1C1819]">
              Special Offers &amp; Dining Combos
            </h2>
            <p className="text-sm sm:text-base text-[#5B5254]">
              Sample dining privileges crafted for CGEC students, campus groups, and families across Cooch Behar.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {SPECIAL_OFFERS.map((offer, idx) => (
              <Reveal
                key={offer.id}
                delay={idx * 0.08}
                className="group rounded-3xl bg-white border border-[#E5DAC8] overflow-hidden shadow-xs hover:shadow-xl transition-all flex flex-col"
              >
                <div className="relative h-48 overflow-hidden bg-[#171415]">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171415]/75 via-transparent to-transparent" />
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-[#D4A017] text-[#171415] px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                    {offer.badge}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-2.5">
                    <h3 className="font-serif-display text-2xl font-bold text-[#1C1819]">
                      {offer.title}
                    </h3>
                    <p className="text-sm text-[#5B5254] leading-relaxed">{offer.description}</p>
                  </div>

                  <div className="pt-4 border-t border-[#EFE7DA] space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#5A1221]">{offer.highlight}</span>
                      <span className="text-[11px] font-mono bg-[#FAF6F0] border border-[#D9CBB8] px-2.5 py-1 rounded-md text-[#463C3E]">
                        {offer.code}
                      </span>
                    </div>
                    <Link
                      to="/menu"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#5A1221] hover:bg-[#3B0A14] text-[#FAF6F0] py-2.5 text-xs font-semibold transition-colors"
                    >
                      <span>Order With This Offer</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="py-16 sm:py-24 bg-[#FAF6F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-[#D4A017]/35 shadow-xl aspect-[4/4.5] bg-[#171415]">
                <img
                  src="/images/interior-dining.jpg"
                  alt="Warm dining interior of Engineering Restaurant"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171415]/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-[#FAF6F0]">
                  <div className="inline-flex items-center gap-2 text-[#E5B842] text-xs font-bold uppercase tracking-widest mb-1">
                    <Award className="h-4 w-4" />
                    Cooch Behar Hospitality
                  </div>
                  <p className="font-serif-display text-2xl font-bold">
                    Thoughtfully Designed For Every Table
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-7 space-y-8">
              <Reveal className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#5A1221]">
                  Why Choose Us
                </span>
                <h2 className="font-serif-display text-4xl sm:text-5xl font-bold text-[#1C1819]">
                  Crafted With Care, Served With Pride
                </h2>
                <p className="text-base text-[#5B5254] max-w-2xl">
                  At Engineering Restaurant, every dish reflects balanced flavors, dependable hygiene, and warm local hospitality right next to Dishari Club.
                </p>
              </Reveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {WHY_CHOOSE_US.map((pillar, idx) => {
                  const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                  return (
                    <Reveal
                      key={pillar.title}
                      delay={idx * 0.06}
                      className="rounded-2xl bg-white border border-[#E5DAC8] p-5 space-y-2.5 shadow-2xs hover:border-[#D4A017]/60 transition-colors"
                    >
                      <div className="h-10 w-10 rounded-xl bg-[#5A1221]/10 text-[#5A1221] flex items-center justify-center">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-serif-display text-xl font-bold text-[#1C1819]">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-[#5B5254] leading-relaxed">{pillar.description}</p>
                    </Reveal>
                  );
                })}
              </div>

              <div>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#5A1221] hover:text-[#3B0A14] underline underline-offset-4"
                >
                  Read Our Full Story &amp; Meet Our Five Owners
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TABLE RESERVATION ================= */}
      <ReservationSection />

      {/* ================= CUSTOMER TESTIMONIALS ================= */}
      <section className="py-16 sm:py-24 bg-[#FAF6F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#5A1221]">
                Guest Impressions
              </span>
              <h2 className="font-serif-display text-4xl sm:text-5xl font-bold text-[#1C1819]">
                What Diners Love About Us
              </h2>
            </div>
            <span className="inline-flex items-center rounded-full bg-[#EFE7DA] border border-[#D9CBB8] px-3.5 py-1.5 text-xs font-medium text-[#5B5254]">
              Sample Demonstration Testimonials (Not Verified Reviews)
            </span>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TESTIMONIALS.map((review, idx) => (
              <Reveal
                key={review.id}
                delay={idx * 0.06}
                className="rounded-2xl bg-white border border-[#E5DAC8] p-6 flex flex-col justify-between gap-5 shadow-2xs"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-[#D4A017]" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < review.rating ? 'fill-[#D4A017] text-[#D4A017]' : 'text-[#D9CBB8]'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-[#3A3234] leading-relaxed italic">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-3 border-t border-[#EFE7DA]">
                  <p className="font-serif-display text-lg font-bold text-[#1C1819]">
                    {review.name}
                  </p>
                  <p className="text-[11px] font-medium text-[#8B6A52] uppercase tracking-wider">
                    {review.context}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= LOCATION & CONTACT CTA STRIP ================= */}
      <section className="py-14 bg-[#F3ECE1] border-t border-[#E5DAC8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#5A1221] text-[#FAF6F0] p-8 sm:p-10 shadow-xl border border-[#D4A017]/30 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-2.5 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#E5B842]">
                Visit Us Today
              </span>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold">
                {RESTAURANT_INFO.name}
              </h2>
              <p className="text-sm sm:text-base text-[#EAE0D5] flex items-start gap-2">
                <MapPin className="h-4 w-4 text-[#E5B842] shrink-0 mt-1" />
                <span>{RESTAURANT_INFO.address}</span>
              </p>
              <p className="text-xs text-[#D8CFC3]">
                Phone / WhatsApp: {RESTAURANT_INFO.phone} • Email: {RESTAURANT_INFO.email}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={RESTAURANT_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#D4A017] hover:bg-[#E5B842] text-[#171415] px-5 py-3 text-xs sm:text-sm font-bold transition-colors"
              >
                <Navigation className="h-4 w-4" />
                Get Directions
              </a>
              <a
                href={`tel:${RESTAURANT_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#171415] hover:bg-[#2A2325] text-[#FAF6F0] px-5 py-3 text-xs sm:text-sm font-semibold border border-[#D4A017]/35 transition-colors"
              >
                <Phone className="h-4 w-4 text-[#E5B842]" />
                Call Now
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#FAF6F0]/35 hover:border-[#E5B842] text-[#FAF6F0] px-5 py-3 text-xs sm:text-sm font-semibold transition-colors"
              >
                Contact Page
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
