'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useMISEStore } from '@/lib/store';
import { Menu, X, ChevronRight } from 'lucide-react';

const navItems = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'why', label: 'Why American Dream', href: '#why' },
  { id: 'retail', label: 'Retail', href: '#retail' },
  { id: 'luxury', label: 'Luxury', href: '#luxury' },
  { id: 'dining', label: 'Dining', href: '#dining' },
  { id: 'attractions', label: 'Attractions', href: '#attractions' },
  { id: 'events', label: 'Events', href: '#events' },
];

const navDelayClasses = [
  '[transition-delay:0ms]', '[transition-delay:80ms]', '[transition-delay:160ms]',
  '[transition-delay:240ms]', '[transition-delay:320ms]', '[transition-delay:400ms]',
  '[transition-delay:480ms]', '[transition-delay:560ms]'
];

export default function Navigation() {
  const { activeSection, mobileNavOpen, toggleMobileNav, setMobileNavOpen, scrolled, setScrolled } = useMISEStore();
  const navRef = useRef<HTMLElement>(null);
  const [hideNav, setHideNav] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 50);
      
      if (currentScrollY > lastScrollY.current && currentScrollY > 300) {
        setHideNav(true);
      } else {
        setHideNav(false);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [setScrolled]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      setMobileNavOpen(false);
    }
  };

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-mise-navy/90 backdrop-blur-xl border-b border-mise-gold/10 shadow-2xl shadow-black/20'
            : 'bg-transparent'
        } ${hideNav ? '-translate-y-full' : 'translate-y-0'}`}
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, '#hero')}
              className="flex items-center gap-3 group"
            >
              <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-lg bg-gradient-to-br from-mise-gold to-mise-gold-dark flex items-center justify-center font-display font-bold text-mise-navy text-sm lg:text-base transition-transform duration-300 group-hover:scale-110">
                M
              </div>
              <div className="hidden sm:block">
                <span className="font-display text-lg lg:text-xl font-semibold tracking-tight text-mise-pearl">
                  MISE
                </span>
                <span className="hidden lg:inline text-mise-slate text-xs ml-2 font-body">
                  American Dream
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.slice(1).map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg ${
                    activeSection === item.id
                      ? 'text-mise-gold'
                      : 'text-mise-slate hover:text-mise-pearl'
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-mise-gold rounded-full" />
                  )}
                </a>
              ))}
            </div>

            {/* Desktop CTA */}
            <a
              href="#events"
              onClick={(e) => handleNavClick(e, '#events')}
              className="hidden lg:flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-mise-gold to-mise-gold-dark text-mise-navy text-sm font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-mise-gold/20 hover:scale-105 active:scale-95"
            >
              Book a Tour
              <ChevronRight className="w-4 h-4" />
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileNav}
              className="lg:hidden p-2 text-mise-pearl hover:text-mise-gold transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileNavOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-mise-navy/98 backdrop-blur-xl transition-all duration-500 lg:hidden ${
          mobileNavOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-6">
          {navItems.map((item, i) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className={`text-2xl font-display font-semibold transition-all duration-500 ${
                activeSection === item.id ? 'text-mise-gold' : 'text-mise-pearl hover:text-mise-gold'
              } ${mobileNavOpen ? navDelayClasses[i % navDelayClasses.length] : '[transition-delay:0ms]'}`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#events"
            onClick={(e) => handleNavClick(e, '#events')}
            className="mt-6 px-8 py-3 bg-gradient-to-r from-mise-gold to-mise-gold-dark text-mise-navy font-semibold rounded-lg"
          >
            Book a Tour
          </a>
        </div>
      </div>
    </>
  );
}
