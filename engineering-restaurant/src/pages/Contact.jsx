import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, ArrowRight } from 'lucide-react';
import { RESTAURANT } from '../data/restaurant';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <main>
      <section className="relative h-[50vh] min-h-[350px] flex items-center justify-center bg-charcoal overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1509389087556-f497936dfaf0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
          alt="Restaurant exterior"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80';
          }}
        />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-white font-serif">Contact Us</h1>
          <p className="mt-4 text-white/80 text-lg">Get in touch with us</p>
        </div>
      </section>

      <section className="py-24">
        <div className="section-padding">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-8">
                <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4 animate-fade-in-up">Contact Information</h2>
                <p className="text-lg text-charcoal/70 mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                  We'd love to hear from you. Whether you have a question, want to place an order,
                  or need to reserve a table, reach out to us using any of the methods below.
                </p>

                <div className="space-y-6">
                  {[
                    {
                      icon: <MapPin size={22} className="text-burgundy-800" />,
                      title: 'Visit Us',
                      text: RESTAURANT.address,
                      link: null,
                    },
                    {
                      icon: <Phone size={22} className="text-burgundy-800" />,
                      title: 'Call Us',
                      text: RESTAURANT.phone,
                      link: `tel:${RESTAURANT.phone}`,
                    },
                    {
                      icon: <Mail size={22} className="text-burgundy-800" />,
                      title: 'Email Us',
                      text: RESTAURANT.email,
                      link: `mailto:${RESTAURANT.email}`,
                    },
                    {
                      icon: <Clock size={22} className="text-burgundy-800" />,
                      title: 'Opening Hours',
                      text: 'Mon - Fri: 11:00 AM - 11:00 PM · Sat - Sun: 11:00 AM - 11:30 PM',
                      link: null,
                    },
                    {
                      icon: <span className="text-green-500 flex-shrink-0">📱</span>,
                      title: 'WhatsApp',
                      text: RESTAURANT.phone,
                      link: `https://wa.me/${RESTAURANT.whatsapp.replace(/\D/g, '')}`,
                    },
                  ].map((item, index) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 p-6 rounded-2xl border border-charcoal-100 hover:shadow-xl hover:shadow-burgundy-800/10 transition-all duration-300 group cursor-pointer animate-fade-in-up"
                      style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                      onClick={() => {
                        if (item.link) window.location.href = item.link;
                      }}
                    >
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-burgundy-50 flex items-center justify-center group-hover:bg-burgundy-800 group-hover:text-white transition-colors">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-semibold text-charcoal">{item.title}</h4>
                        {item.link ? (
                          <a href={item.link} className="text-gold text-sm hover:underline transition-colors">
                            {item.text}
                          </a>
                        ) : (
                          <p className="text-charcoal/70 text-sm">{item.text}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex gap-3">
                  <button className="flex-1 flex items-center gap-2 rounded-lg bg-burgundy-800 px-6 py-4 font-semibold text-white hover:bg-burgundy-700 transition-all">
                    <MapPin size={20} />
                    Get Directions
                  </button>
                  <a
                    href={`https://wa.me/${RESTAURANT.whatsapp.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center gap-2 rounded-lg bg-green-500 px-6 py-4 font-semibold text-white hover:bg-green-600 transition-all"
                  >
                    <span className="text-2xl">📱</span>
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <div className="rounded-3xl overflow-hidden shadow-xl border border-charcoal-100">
                  <iframe
                    className="w-full h-[400px]"
                    src="https://www.google.com/maps/embed/v1/place?key=YOUR_GOOGLE_MAPS_API_KEY&q=Dishari%20Club,%20Near%20Cooch%20Behar%20Government%20Engineering%20College,%20Cooch%20Behar,%20West%20Bengal,%20India"
                    allowFullScreen
                    loading="lazy"
                    title="Restaurant location"
                  />
                </div>
                <div className="mt-6 flex items-center gap-4 text-gold">
                  <span className="text-burgundy-800 font-bold">📍</span>
                  <span className="text-charcoal/80 font-medium">
                    Dishari Club, Near Cooch Behar Government Engineering College, Cooch Behar, West Bengal, India
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-charcoal rounded-3xl p-8 text-center">
                  <div className="w-12 h-12 rounded-full bg-burgundy-800 flex items-center justify-center mx-auto mb-4">
                    {i === 1 ? (
                      <Phone size={20} className="text-white" />
                    ) : i === 2 ? (
                      <Mail size={20} className="text-white" />
                    ) : (
                      <span className="text-2xl">📱</span>
                    )}
                  </div>
                  <h4 className="text-xl font-bold text-charcoal mb-2">
                    {i === 1 ? 'Call Now' : i === 2 ? 'Email Us' : 'WhatsApp'}
                  </h4>
                  <p className="text-sm text-charcoal/60">
                    {i === 1 ? RESTAURANT.phone : i === 2 ? RESTAURANT.email : RESTAURANT.phone}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-16 rounded-3xl overflow-hidden border border-charcoal-100 shadow-sm bg-charcoal-50">
              <div className="p-8 lg:p-12">
                <h3 className="text-2xl md:text-3xl font-bold text-charcoal mb-6 text-center">Send Us a Message</h3>
                <p className="text-center text-charcoal/60 mb-8 max-w-md mx-auto">
                  Have a question or feedback? Fill out the form below and we'll get back to you.
                </p>
                <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-charcoal-200 focus:ring-2 focus:ring-burgundy-800 focus:border-transparent outline-none transition-all"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-1">
                      Phone
                    </label>
                    <input
                      type="tel"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-charcoal-200 focus:ring-2 focus:ring-burgundy-800 focus:border-transparent outline-none transition-all"
                      placeholder="+91 XXXXXXXXXX"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-charcoal-200 focus:ring-2 focus:ring-burgundy-800 focus:border-transparent outline-none transition-all"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-1">
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-charcoal-200 focus:ring-2 focus:ring-burgundy-800 focus:border-transparent outline-none transition-all"
                      placeholder="Your message"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full btn-primary"
                  >
                    Send Message <ArrowRight size={20} />
                  </button>
                </form>
                {submitted && (
                  <div className="mt-6 p-4 rounded-xl bg-green-50 border border-green-100 text-green-800 text-sm text-center">
                    Thank you for your message! We will get back to you soon.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;