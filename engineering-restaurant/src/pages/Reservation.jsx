import React, { useState } from 'react';
import { Check, Calendar } from 'lucide-react';
import { RESTAURANT } from '../data/restaurant';

const Reservation = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 8000);
  };

  const handleReservationWhatsApp = () => {
    const message = `🏠 *Table Reservation Request - ${RESTAURANT.name}*\n\nWould you like me to submit a table reservation?`;
    const url = `https://wa.me/${RESTAURANT.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <main>
      <section className="relative h-[50vh] min-h-[350px] flex items-center justify-center bg-charcoal overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
          alt="Restaurant interior"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-white font-serif">Reserve a Table</h1>
          <p className="mt-4 text-white/80 text-lg">Make your visit memorable</p>
        </div>
      </section>

      <section className="py-24">
        <div className="section-padding">
          <div className="container-custom max-w-3xl">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-charcoal-100 animate-fade-in">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-3">Book Your Table</h2>
                <p className="text-charcoal/70">Fill out the form below to request a reservation.</p>
              </div>

              {submitted && (
                <div className="mb-8 p-4 rounded-xl bg-green-50 border border-green-100 text-green-800 text-sm text-center">
                  Reservation request submitted successfully! Please confirm with our team on WhatsApp.
                  Reservations are subject to restaurant confirmation.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Customer Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      name="name"
                      className="w-full px-4 py-3 rounded-xl border border-charcoal-200 focus:ring-2 focus:ring-burgundy-800 focus:border-transparent outline-none transition-all"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      name="phone"
                      className="w-full px-4 py-3 rounded-xl border border-charcoal-200 focus:ring-2 focus:ring-burgundy-800 focus:border-transparent outline-none transition-all"
                      placeholder="+91 XXXXXXXXXX"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      required
                      name="date"
                      className="w-full px-4 py-3 rounded-xl border border-charcoal-200 focus:ring-2 focus:ring-burgundy-800 focus:border-transparent outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Time <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="time"
                      required
                      name="time"
                      className="w-full px-4 py-3 rounded-xl border border-charcoal-200 focus:ring-2 focus:ring-burgundy-800 focus:border-transparent outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Number of Guests <span className="text-red-500">*</span>
                    </label>
                    <select
                      required
                      name="guests"
                      className="w-full px-4 py-3 rounded-xl border border-charcoal-200 focus:ring-2 focus:ring-burgundy-800 focus:border-transparent outline-none transition-all"
                    >
                      <option value="">Select guests</option>
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                        <option key={n} value={n}>
                          {n} {n > 1 ? 'guests' : 'guest'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Special Requests
                    </label>
                    <textarea
                      name="notes"
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl border border-charcoal-200 focus:ring-2 focus:ring-burgundy-800 focus:border-transparent outline-none transition-all"
                      placeholder="Any special requests (birthday, anniversary, etc.)"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary"
                >
                  <Calendar size={20} />
                  Submit Reservation Request
                </button>

                <button
                  type="button"
                  onClick={handleReservationWhatsApp}
                  className="w-full btn-outline"
                >
                  Submit via WhatsApp
                </button>
              </form>

              <div className="mt-8 p-4 rounded-xl bg-charcoal-50 border border-charcoal-100 text-center">
                <p className="text-sm text-charcoal/60">
                  Reservations are subject to restaurant confirmation.
                </p>
                <p className="text-sm text-charcoal/60 mt-1">
                  For larger parties or special events, please call us at{' '}
                  <a href={`tel:${RESTAURANT.phone}`} className="text-gold hover:underline">
                    {RESTAURANT.phone}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Reservation;