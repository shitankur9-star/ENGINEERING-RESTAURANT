import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { RESTAURANT } from '../../data/restaurant';

const Hero = () => {
  return (
    <section className="relative h-[90vh] min-h-[700px] flex items-center justify-center overflow-hidden bg-charcoal">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1543353219-c9b099f044a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
          alt="Hero food photography"
          className="w-full h-full object-cover object-center opacity-80"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="relative z-10 container-custom text-center py-20 px-6">
        <div
          className="inline-block px-5 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium tracking-wider uppercase animate-fade-in-up"
          style={{ animationDelay: '0.1s' }}
        >
          New Indian Cuisine
        </div>

        <h1 className="mt-6 text-5xl md:text-7xl font-bold text-white font-serif leading-tight animate-fade-in-up"
          style={{ animationDelay: '0.2s' }}>
          {RESTAURANT.tagline}
        </h1>

        <p className="mt-6 max-w-xl mx-auto text-white/90 text-lg md:text-xl leading-relaxed animate-fade-in-up"
          style={{ animationDelay: '0.3s' }}>
          Experience exquisite flavors crafted by culinary masters at Engineering Restaurant,
          nestled near Cooch Behar Government Engineering College. Premium multi-cuisine dining,
          warm hospitality, and unforgettable moments await you.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4 animate-fade-in-up"
          style={{ animationDelay: '0.4s' }}>
          <Link
            to="/menu"
            className="group relative flex items-center gap-2 rounded-full bg-burgundy-800 px-8 py-4 font-bold text-white transition-all hover:bg-burgundy-700 hover:shadow-lg hover:shadow-burgundy-800/40 hover:-translate-y-1"
          >
            Explore Our Menu
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href={`https://wa.me/${RESTAURANT.whatsapp.replace(/\D/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center gap-2 rounded-full bg-gold px-8 py-4 font-bold text-charcoal transition-all hover:bg-goldLight hover:-translate-y-1"
          >
            <MessageCircle size={20} />
            Order on WhatsApp
          </a>
        </div>

        <div className="mt-20 flex items-center justify-center gap-6 opacity-90 animate-fade-in-up"
          style={{ animationDelay: '0.5s' }}>
          <span className="text-white/80 flex items-center gap-2 text-sm">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Open Daily 11 AM - 11 PM
          </span>
          <span className="text-white/80 flex items-center gap-2 text-sm">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Free Delivery Above ₹499
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;