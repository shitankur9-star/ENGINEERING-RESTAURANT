import React from 'react';
import { RESTAURANT } from '../../data/restaurant';

const OwnerProfiles = () => {
  return (
    <section className="py-16 bg-charcoal-50">
      <div className="section-padding">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4 animate-fade-in-up">
            The People Behind Engineering Restaurant
          </h2>
          <p className="text-lg text-charcoal/70 mb-12 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            A team of passionate individuals working together to bring great food, quality,
            and memorable dining experiences to our customers.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
            {RESTAURANT.owners.map((owner, index) => (
              <div
                key={owner}
                className="group bg-charcoal rounded-3xl overflow-hidden border border-charcoal-100 hover:shadow-2xl hover:shadow-burgundy-800/20 hover:-translate-y-2 transition-all duration-500 animate-fade-in-up"
                style={{ animationDelay: `${0.3 + index * 0.1}s` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1555655986-699514d10f2f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80"
                    alt={`${owner} profile`}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-charcoal mb-3 group-hover:text-gold transition-colors">
                    {owner}
                  </h3>
                  <p className="text-charcoal/60 text-sm">
                    Co-Founder & Partner
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OwnerProfiles;