import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import Hero from '../components/Home/Hero';
import PopularDishes from '../components/Home/PopularDishes';
import Testimonials from '../components/Home/Testimonials';
import { RESTAURANT } from '../data/restaurant';

const Home = () => {
  const whyUs = [
    {
      title: 'Fresh Ingredients',
      description: 'Locally sourced fresh produce and quality proteins',
      icon: '🌱',
    },
    {
      title: 'Authentic Recipes',
      description: 'Traditional cooking methods passed down through generations',
      icon: '🍲',
    },
    {
      title: 'Premium Quality',
      description: 'Uncompromising standards in every dish we serve',
      icon: '⭐',
    },
    {
      title: 'Warm Hospitality',
      description: 'Personalized service that makes you feel at home',
      icon: '🤝',
    },
  ];

  return (
    <main>
      <Hero />

      <section className="py-24">
        <div className="section-padding">
          <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-6 animate-fade-in-up">
              Welcome to Engineering Restaurant
            </h2>
            <p className="text-lg md:text-xl leading-relaxed text-charcoal/80 max-w-4xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              {RESTAURANT.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
              {whyUs.map((item, index) => (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-8 text-center hover:shadow-xl hover:shadow-burgundy-800/20 transition-all duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                >
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold text-charcoal mb-3">{item.title}</h3>
                  <p className="text-charcoal/70 text-sm">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-16 flex flex-wrap justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
              <Link to="/menu" className="btn-primary">
                Explore Our Menu
              </Link>
              <a
                href={`https://wa.me/${RESTAURANT.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <PopularDishes />

      <section className="py-24 bg-charcoal-50">
        <div className="section-padding">
          <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-6 animate-fade-in-up">
              Special Offers & Promotions
            </h2>
            <p className="text-lg text-charcoal/70 mb-12 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Exciting deals and offers await you! Check out our current promotions and enjoy delicious
              savings on your favorite dishes.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: '10% Off Delivery',
                  description: 'Free delivery on orders above ₹499. Otherwise ₹40 delivery charge.',
                  code: 'ENGINEERED10',
                },
                {
                  title: '15% Off First Order',
                  description: 'Welcome offer for new customers on your first online order.',
                  code: 'WELCOME15',
                },
                {
                  title: 'Family Feast',
                  description: 'Multi-course meals available for parties. Contact us for details.',
                  code: 'FAMILY',
                },
              ].map((offer, index) => (
                <div
                  key={offer.code}
                  className="bg-charcoal rounded-3xl p-8 hover:shadow-xl hover:shadow-burgundy-800/20 hover:-translate-y-1 transition-all duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                >
                  <h3 className="text-2xl font-bold text-charcoal mb-3">{offer.title}</h3>
                  <p className="text-charcoal/60 mb-6">{offer.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-gold text-sm font-semibold">{offer.code}</span>
                    <span className="text-charcoal/50 text-sm">Limited Time</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
    </main>
  );
};

export default Home;