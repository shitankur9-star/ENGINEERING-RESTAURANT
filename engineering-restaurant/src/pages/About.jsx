import React from 'react';
import { Check } from 'lucide-react';
import { RESTAURANT } from '../data/restaurant';
import OwnerProfiles from '../components/About/OwnerProfiles';

const About = () => {
  return (
    <main>
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center bg-charcoal overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
          alt="Restaurant interior"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80';
          }}
        />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-white font-serif">About Us</h1>
          <p className="mt-4 text-white/80 text-lg">Get to know the story behind Engineering Restaurant</p>
        </div>
      </section>

      <section className="py-24">
        <div className="section-padding">
          <div className="container-custom max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-6 animate-fade-in-up">Our Story</h2>
            <p className="text-lg leading-relaxed text-charcoal/80 mb-6">
              Welcome to Engineering Restaurant, where culinary excellence meets warm hospitality.
              Located near Cooch Behar Government Engineering College, we serve authentic Indian,
              Chinese and Continental delicacies crafted with fresh ingredients and heartfelt passion.
              Our journey began with a vision to create a premium dining experience that brings people
              together through exceptional food and service.
            </p>
            <p className="text-lg leading-relaxed text-charcoal/80">
              Over the years, we have grown into a beloved dining destination, known for our consistent
              quality, generous portions, and the genuine warmth of our team. Every plate that leaves
              our kitchen carries our commitment to taste, hygiene, and hospitality.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-charcoal-50">
        <div className="section-padding">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Fresh Ingredients',
                  text: 'We source fresh, local produce every day. Quality proteins, seasonal vegetables and aromatic spices form the foundation of every dish.',
                },
                {
                  title: 'Quality & Hygiene',
                  text: 'Our kitchen follows strict hygiene protocols. Clean preparation areas, fresh oil, and careful handling ensure food that is safe and delicious.',
                },
                {
                  title: 'Our Hospitality',
                  text: 'We believe dining is about more than food. Our team welcomes every guest with genuine warmth, making each visit feel like coming home.',
                },
              ].map((item, index) => (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-8 hover:shadow-xl hover:shadow-burgundy-800/20 transition-all duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <h3 className="text-2xl font-bold text-charcoal mb-4">{item.title}</h3>
                  <p className="text-charcoal/70 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="section-padding">
          <div className="container-custom">
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-6 animate-fade-in-up">Our Food Philosophy</h2>
            <p className="text-lg leading-relaxed text-charcoal/80 mb-12 max-w-4xl">
              At Engineering Restaurant, we believe that great food begins with the finest ingredients.
              Every dish is prepared with meticulous care, using locally sourced produce and traditional
              techniques. Our commitment to quality and hygiene ensures a safe and enjoyable dining
              experience for every guest.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Fresh ingredients"
                className="rounded-3xl h-80 w-full object-cover hover:scale-[1.02] transition-transform duration-500"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
                }}
              />
              <img
                src="https://images.unsplash.com/photo-1552566626-52f8b828add9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Chef at work"
                className="rounded-3xl h-80 w-full object-cover hover:scale-[1.02] transition-transform duration-500"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
                }}
              />
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-6 animate-fade-in-up">Why Customers Choose Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                'Authentic multi-cuisine menu with something for everyone',
                'Fresh ingredients and uncompromising hygiene standards',
                'Warm, attentive service in a comfortable ambience',
                'Convenient online ordering and WhatsApp support',
                'Great value with generous portions and fair prices',
                'Perfect location near Cooch Behar Engineering College',
              ].map((point, index) => (
                <div key={index} className="flex items-start gap-3 animate-fade-in-up" style={{ animationDelay: `${index * 0.08}s` }}>
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-burgundy-800 flex items-center justify-center mt-0.5">
                    <Check size={14} className="text-white" />
                  </span>
                  <p className="text-charcoal/80 leading-relaxed">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <OwnerProfiles />
    </main>
  );
};

export default About;