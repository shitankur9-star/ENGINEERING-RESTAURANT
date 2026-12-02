import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { RESTAURANT } from '../data/restaurant';

const Footer = () => {
  return (
    <footer className="bg-charcoal">
      <div className="section-padding py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-burgundy-800 flex items-center justify-center">
                <span className="text-white font-bold text-lg">ER</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-charcoal">
                  Engineering Restaurant
                </h3>
                <p className="text-xs text-gold">Premium Dining Experience</p>
              </div>
            </div>
            <p className="text-sm text-charcoal/60">
              A premium multi-cuisine restaurant serving authentic Indian, Chinese and Continental
              delicacies in a warm, inviting ambience.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-charcoal-700 flex items-center justify-center text-gold hover:bg-charcoal-800 hover:-translate-y-0.5 transition-all"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-charcoal-700 flex items-center justify-center text-gold hover:bg-charcoal-800 hover:-translate-y-0.5 transition-all"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-charcoal-700 flex items-center justify-center text-gold hover:bg-charcoal-800 hover:-translate-y-0.5 transition-all"
              >
                <Twitter size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-charcoal mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/about"
                  className="text-charcoal/60 hover:text-charcoal hover:underline transition-colors text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/menu"
                  className="text-charcoal/60 hover:text-charcoal hover:underline transition-colors text-sm"
                >
                  Menu
                </Link>
              </li>
              <li>
                <Link
                  to="/gallery"
                  className="text-charcoal/60 hover:text-charcoal hover:underline transition-colors text-sm"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-charcoal/60 hover:text-charcoal hover:underline transition-colors text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-charcoal mb-4">Opening Hours</h4>
            <ul className="space-y-2 text-sm text-charcoal/60">
              <li>Monday - Friday: 11:00 AM - 11:00 PM</li>
              <li>Saturday - Sunday: 11:00 AM - 11:30 PM</li>
              <li className="text-gold">Daily: 11:00 AM - 11:00 PM</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-charcoal mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex gap-2 text-charcoal/60 text-sm">
                <MapPin size={16} className="text-gold flex-shrink-0 mt-1" />
                <span>{RESTAURANT.address}</span>
              </li>
              <li className="flex gap-2 text-charcoal/60 text-sm">
                <Phone size={16} className="text-gold flex-shrink-0" />
                <a
                  href={`tel:${RESTAURANT.phone}`}
                  className="hover:text-gold transition-colors"
                >
                  {RESTAURANT.phone}
                </a>
              </li>
              <li className="flex gap-2 text-charcoal/60 text-sm">
                <Mail size={16} className="text-gold flex-shrink-0" />
                <a
                  href={`mailto:${RESTAURANT.email}`}
                  className="hover:text-gold transition-colors"
                >
                  {RESTAURANT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-charcoal-700 mt-8 pt-6 flex justify-between items-center">
          <p className="text-xs text-charcoal/50">
            © 2024 Engineering Restaurant. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="text-xs text-charcoal/50 hover:text-charcoal transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-xs text-charcoal/50 hover:text-charcoal transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;