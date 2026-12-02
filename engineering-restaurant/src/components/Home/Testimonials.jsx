import React from 'react';
import { RESTAURANT } from '../../data/restaurant';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 'testimonial-1',
      name: 'Rahul Sharma',
      rating: 5,
      text: 'The food at Engineering Restaurant is absolutely amazing! The paneer tikka and butter chicken were delicious. Will definitely come back.',
    },
    {
      id: 'testimonial-2',
      name: 'Priya Mehta',
      rating: 4,
      text: 'Great ambiance and excellent service. The dal makhani and naan were perfect. A must-visit place in Cooch Behar.',
    },
    {
      id: 'testimonial-3',
      name: 'Anil Kumar',
      rating: 5,
      text: 'The biryani was fantastic! The restaurant has a beautiful atmosphere and the staff is very friendly.',
    },
    {
      id: 'testimonial-4',
      name: 'Sita Devi',
      rating: 4,
      text: 'Loved the veg options and the presentation. The rasmalai was the best I have ever had!',
    },
  ];

  return (
    <section className="py-24 bg-charcoal-50">
      <div className="section-padding">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4 animate-fade-in-up">
            What Our Customers Say
          </h2>
          <p className="text-lg text-charcoal/70 mb-12 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Here's what some of our valued customers have to say about their experience.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="bg-charcoal rounded-3xl p-6 hover:shadow-xl hover:shadow-burgundy-800/20 hover:-translate-y-1 transition-all duration-500 animate-fade-in-up"
                style={{ animationDelay: `${0.3 + index * 0.1}s` }}
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-gold text-gold" />
                  ))}
                </div>

                <p className="text-charcoal/80 text-sm leading-relaxed mb-4">
                  &ldquo;{testimonial.text}&rdquo;
                </p>

                <div className="border-t border-charcoal-100 pt-3">
                  <h4 className="font-semibold text-charcoal text-sm">
                    {testimonial.name}
                  </h4>
                  <span className="text-xs text-charcoal/50">Verified Review</span>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-sm text-charcoal/50">
            All testimonials shown are for demonstration purposes only.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;