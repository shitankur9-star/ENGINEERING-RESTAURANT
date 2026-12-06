import { Link } from 'react-router-dom';
import {
  Leaf,
  ShieldCheck,
  HeartHandshake,
  Utensils,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import PageHead from '../components/PageHead';
import Reveal from '../components/Reveal';
import { OWNERS, TEAM_GROUP_PHOTO, WHY_CHOOSE_US } from '../data/restaurantData';

const PHILOSOPHY_PILLARS = [
  {
    icon: Leaf,
    title: 'Fresh Ingredients',
    description:
      'Every morning starts with hand-picked vegetables, aromatic basmati grains, fresh paneer, and quality proteins sourced carefully so dishes taste bright and natural.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality and Hygiene',
    description:
      'Our kitchen maintains disciplined cleanliness across prep counters, storage, tandoor pits, and woks—using clean cooking oils and filtered water for every recipe.',
  },
  {
    icon: HeartHandshake,
    title: 'Our Hospitality',
    description:
      'Whether you are stepping in after lectures at CGEC or celebrating an evening with family, you are greeted with attentive, unhurried warmth.',
  },
  {
    icon: Utensils,
    title: 'Our Food Philosophy',
    description:
      'Respect the integrity of each cuisine—slow-cooked Bengali Kosha, charcoal-roasted kebabs, delicately layered Dum Biryani, and vibrant high-flame Indo-Chinese.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHead
        title="About Us"
        description="Discover the story, culinary philosophy, hygiene standards, and the five founding owners behind Engineering Restaurant in Cooch Behar."
      />

      {/* Page Hero */}
      <section className="pt-28 pb-16 sm:pt-36 sm:pb-20 bg-[#171415] text-[#FAF6F0] relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top_right,#5A1221_0%,transparent_55%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4A017]/40 bg-[#5A1221]/50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5B842]">
              <Sparkles className="h-3.5 w-3.5" />
              About Engineering Restaurant
            </span>
            <h1 className="font-serif-display text-4xl sm:text-6xl font-bold leading-tight">
              Where Engineering Precision Meets{' '}
              <span className="text-[#E5B842] italic font-semibold">Culinary Soul</span>
            </h1>
            <p className="text-base sm:text-lg text-[#DED4C8] leading-relaxed">
              Located at Dishari Club near Cooch Behar Government Engineering College, Engineering Restaurant was built around one simple belief: great food brings people together and turns everyday meals into lasting memories.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story & About Engineering Restaurant */}
      <section className="py-16 sm:py-24 bg-[#FAF6F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#5A1221]">
                  Our Story
                </span>
                <h2 className="font-serif-display text-4xl sm:text-5xl font-bold text-[#1C1819]">
                  Born Beside Campus, Crafted For All of Cooch Behar
                </h2>
              </div>

              <p className="text-base text-[#463C3E] leading-relaxed">
                Engineering Restaurant began as a shared dream among five friends who wanted to create a dining place near Cooch Behar Government Engineering College that felt both elevated and genuinely welcoming.
              </p>
              <p className="text-base text-[#463C3E] leading-relaxed">
                Instead of limiting ourselves to one narrow style, we designed a dedicated multi-cuisine kitchen—where authentic Bengali classics like Chicken Kosha and Mutton Kosha share the stage with smoky clay-oven Tandoori platters, fragrant Dum Biryani, creamy North Indian curries, and crisp Indo-Chinese wok dishes.
              </p>

              <div className="rounded-2xl bg-[#F3ECE1] border border-[#E5DAC8] p-5 space-y-2">
                <h3 className="font-serif-display text-2xl font-bold text-[#5A1221]">
                  About Engineering Restaurant
                </h3>
                <p className="text-sm text-[#463C3E] leading-relaxed">
                  From casual weekday lunches and evening Masala Chai breaks to celebratory family dinners, we focus on consistent taste, generous portions, transparent rupee pricing, and friendly service.
                </p>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="overflow-hidden rounded-2xl aspect-[4/5] shadow-lg border border-[#E5DAC8] bg-[#171415]">
                  <img
                    src="/images/interior-dining.jpg"
                    alt="Dining room ambiance at Engineering Restaurant"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl aspect-[4/3] shadow-lg border border-[#E5DAC8] bg-[#171415]">
                  <img
                    src="/images/starters-tandoori.jpg"
                    alt="Charcoal grilled tandoori platter"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="overflow-hidden rounded-2xl aspect-[4/3] shadow-lg border border-[#E5DAC8] bg-[#171415]">
                  <img
                    src="/images/kitchen-craft.jpg"
                    alt="Spices and kitchen preparation"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl aspect-[4/5] shadow-lg border border-[#E5DAC8] bg-[#171415]">
                  <img
                    src="/images/biryani.jpg"
                    alt="Signature handi biryani"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Food Philosophy, Fresh Ingredients, Quality & Hygiene, Hospitality */}
      <section className="py-16 sm:py-24 bg-[#F3ECE1] border-y border-[#E5DAC8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#5A1221]">
              Our Standards
            </span>
            <h2 className="font-serif-display text-4xl sm:text-5xl font-bold text-[#1C1819]">
              Philosophy, Freshness &amp; Hygiene
            </h2>
            <p className="text-sm sm:text-base text-[#5B5254]">
              Four pillars guide every plate that leaves our kitchen pass.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PHILOSOPHY_PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={item.title}
                  delay={idx * 0.07}
                  className="rounded-3xl bg-white border border-[#E5DAC8] p-7 sm:p-8 shadow-2xs flex items-start gap-5"
                >
                  <div className="h-12 w-12 rounded-2xl bg-[#5A1221] text-[#E5B842] flex items-center justify-center shrink-0">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-serif-display text-2xl font-bold text-[#1C1819]">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#5B5254] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Customers Choose Us */}
      <section className="py-16 sm:py-20 bg-[#FAF6F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#5A1221] text-[#FAF6F0] p-8 sm:p-12 border border-[#D4A017]/30 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#E5B842]">
                  Why Customers Choose Us
                </span>
                <h2 className="font-serif-display text-3xl sm:text-4xl font-bold">
                  A Dining Experience You Can Count On
                </h2>
                <p className="text-sm text-[#E8DDD0] leading-relaxed">
                  From quick student lunches to warm weekend family meals, our team works hands-on every day to keep quality high and flavors memorable.
                </p>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WHY_CHOOSE_US.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-[#3B0A14]/80 border border-[#D4A017]/25 p-4 space-y-1.5"
                  >
                    <div className="flex items-center gap-2 text-[#E5B842] font-semibold text-sm">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>{item.title}</span>
                    </div>
                    <p className="text-xs text-[#E8DDD0]/85 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MEET OUR OWNERS ================= */}
      <section id="owners" className="py-16 sm:py-24 bg-[#171415] text-[#FAF6F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <span className="inline-flex items-center rounded-full border border-[#D4A017]/40 bg-[#5A1221]/50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5B842]">
              Meet Our Owners
            </span>
            <h2 className="font-serif-display text-4xl sm:text-5xl font-bold">
              The People Behind Engineering Restaurant
            </h2>
            <p className="text-sm sm:text-base text-[#D8CFC3] leading-relaxed">
              A team of passionate individuals working together to bring great food, quality, and memorable dining experiences to our customers.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {OWNERS.map((owner, idx) => (
              <Reveal
                key={owner.id}
                delay={idx * 0.06}
                className="group rounded-3xl bg-[#221D1F] border border-[#D4A017]/25 hover:border-[#D4A017]/70 p-4 text-center transition-all duration-300 shadow-lg hover:-translate-y-1"
              >
                <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl bg-[#1C1718] border border-[#D4A017]/25">
                  <img
                    src={owner.image}
                    alt={owner.name}
                    loading="lazy"
                    className={`h-full w-full object-cover ${owner.objectPosition || 'object-top'} transition-transform duration-500 group-hover:scale-105`}
                  />
                </div>
                <div className="pt-4 pb-2 space-y-1">
                  <h3 className="font-serif-display text-2xl font-bold text-[#FAF6F0] group-hover:text-[#E5B842] transition-colors">
                    {owner.name}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#D8CFC3]/75">
                    Engineering Restaurant
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Complete Team Group Photo */}
          <Reveal delay={0.15} className="mt-12 max-w-4xl mx-auto">
            <div className="rounded-3xl bg-[#221D1F] border border-[#D4A017]/30 p-3 sm:p-4 shadow-2xl">
              <div className="overflow-hidden rounded-2xl aspect-[4/3] sm:aspect-[16/10] bg-[#1C1718]">
                <img
                  src={TEAM_GROUP_PHOTO.image}
                  alt={TEAM_GROUP_PHOTO.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <p className="pt-3.5 pb-1 text-center text-xs sm:text-sm font-medium tracking-wide text-[#D8CFC3]">
                {TEAM_GROUP_PHOTO.caption}
              </p>
            </div>
          </Reveal>

          <div className="mt-14 text-center">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-[#D4A017] hover:bg-[#E5B842] text-[#171415] px-7 py-3.5 text-sm font-bold transition-colors"
            >
              <span>Explore Our Full Menu</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
