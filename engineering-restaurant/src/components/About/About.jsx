import React from 'react';
import { Link } from 'react-router-dom';
import { RESTAURANT } from '../../data/restaurant';
import OwnerProfiles from '../OwnerProfiles';

const About = () => {
  return (
    <section className="py-24">
      <div className="section-padding">
        <div className="container-custom">
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-12 animate-fade-in-up">Our Story</h2>
          <p className="text-lg md:text-xl leading-relaxed text-charcoal/80 mb-8">
            Welcome to Engineering Restaurant, where culinary excellence meets warm hospitality.
            Located near Cooch Behar Government Engineering College, we serve authentic Indian, Chinese and
            Continental delicacies crafted with fresh ingredients and heartfelt passion. Our journey began
            with a vision to create a premium dining experience that brings people together through exceptional
            food and service.
          </p>

          <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-2xl md:text-3xl font-bold text-charcoal mb-6">Our Food Philosophy</h3>
            <p className="text-lg md:text-xl leading-relaxed text-charcoal/80">
              At Engineering Restaurant, we believe that great food begins with the finest ingredients.
              Every dish is prepared with meticulous care, using locally sourced produce and traditional
              techniques. Our commitment to quality and hygiene ensures a safe and enjoyable dining experience
              for every guest.
            </p>
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <h3 className="text-2xl md:text-3xl font-bold text-charcoal mb-6">Our Hospitality</h3>
            <p className="text-lg md:text-xl leading-relaxed text-charcoal/80">
              Our team is dedicated to providing personalized service with a warm smile. Whether you're
              celebrating a special occasion or enjoying a casual meal, we strive to make every visit
              memorable. We believe in creating a welcoming atmosphere where you can relax and savor
              delicious food with family and friends.
            </p>
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <h3 className="text-2xl md:text-3xl font-bold text-charcoal mb-6">Why Customers Choose Us</h3>
            <p className="text-lg md:text-xl leading-relaxed text-charcoal/80">
              Experience the perfect blend of flavor, quality, and service. Our menu features a diverse
              selection of dishes to satisfy every palate, from classic Indian favorites to contemporary
              Chinese and Continental specialties. With a commitment to excellence in every aspect of
              your dining experience, Engineering Restaurant is your destination for premium multi-cuisine
              dining in Cooch Behar.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;