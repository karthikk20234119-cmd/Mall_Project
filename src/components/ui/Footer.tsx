'use client';

import React from 'react';
import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-mise-navy border-t border-mise-gold/10">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        {/* Main Footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-mise-gold to-mise-gold-dark flex items-center justify-center font-display font-bold text-mise-navy text-base">
                M
              </div>
              <div>
                <div className="font-display text-xl font-semibold text-mise-pearl">MISE</div>
                <div className="text-mise-slate text-xs">Mall Interactive Sales Experience</div>
              </div>
            </div>
            <p className="text-mise-slate text-sm leading-relaxed">
              An interactive sales platform showcasing American Dream — the premier retail and entertainment destination in the New York metropolitan area.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-mise-pearl mb-4">Explore</h4>
            <ul className="space-y-2">
              {['Why American Dream', 'Retail', 'Luxury Wing', 'Dining & Lifestyle', 'Attractions', 'Events & Venues'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(/[^a-z]/g, '')}`} className="text-mise-slate text-sm hover:text-mise-gold transition-colors duration-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-mise-pearl mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-mise-slate text-sm">
                <MapPin className="w-4 h-4 text-mise-gold mt-0.5 flex-shrink-0" />
                <span>1 American Dream Way<br />East Rutherford, NJ 07073</span>
              </li>
              <li className="flex items-center gap-3 text-mise-slate text-sm">
                <Phone className="w-4 h-4 text-mise-gold flex-shrink-0" />
                <span>(833) 263-7326</span>
              </li>
              <li className="flex items-center gap-3 text-mise-slate text-sm">
                <Mail className="w-4 h-4 text-mise-gold flex-shrink-0" />
                <span>leasing@americandream.com</span>
              </li>
            </ul>
          </div>

          {/* Leasing */}
          <div>
            <h4 className="font-display font-semibold text-mise-pearl mb-4">Leasing Inquiries</h4>
            <p className="text-mise-slate text-sm mb-4">
              Interested in bringing your brand to American Dream? Our leasing team is ready to help you find the perfect space.
            </p>
            <a
              href="#events"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-mise-gold/10 border border-mise-gold/30 text-mise-gold text-sm font-medium rounded-lg hover:bg-mise-gold/20 transition-all duration-300"
            >
              Get in Touch
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-mise-slate/50 text-xs">
            © {currentYear} MISE — Mall Interactive Sales Experience. Built for Liat AI screening assignment.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-mise-slate/50 text-xs">Designed with precision</span>
            <span className="text-mise-gold/30 text-xs">●</span>
            <span className="text-mise-slate/50 text-xs">American Dream Mall, NJ</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
