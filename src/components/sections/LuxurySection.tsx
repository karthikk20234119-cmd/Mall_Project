'use client';

import React, { useState, useRef, useEffect } from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import CTAButton from '@/components/ui/CTAButton';
import { Sparkles, Crown, Star, Gem } from 'lucide-react';

const luxuryBrands = [
  'Hermès', 'Saks Fifth Avenue', 'Tiffany & Co.', 'Dolce & Gabbana',
  'Saint Laurent', 'Balenciaga', 'Cartier', 'Gucci',
  'Louis Vuitton', 'Prada', 'Burberry', 'Versace',
];

const editorialSlides = [
  {
    title: 'Curated Luxury',
    description: 'A meticulously designed retail corridor housing the world\'s most prestigious fashion houses — each boutique crafted to deliver an immersive brand experience.',
    accent: 'from-amber-900/40 to-yellow-900/40',
    icon: <Crown className="w-8 h-8" />,
  },
  {
    title: 'Flagship Exclusivity',
    description: 'The only address in the tri-state region where brands like Hermès, Saks, and Tiffany operate flagship-scale boutiques under one prestigious roof.',
    accent: 'from-purple-900/40 to-blue-900/40',
    icon: <Star className="w-8 h-8" />,
  },
  {
    title: 'Premier Positioning',
    description: 'Positioned to command the highest rent premiums in the region, with foot traffic from 40M+ annual visitors and proximity to the nation\'s wealthiest zip codes.',
    accent: 'from-emerald-900/40 to-teal-900/40',
    icon: <Gem className="w-8 h-8" />,
  },
];

const brandDelayClasses = [
  '[animation-delay:0ms]', '[animation-delay:50ms]', '[animation-delay:100ms]', 
  '[animation-delay:150ms]', '[animation-delay:200ms]', '[animation-delay:250ms]', 
  '[animation-delay:300ms]', '[animation-delay:350ms]', '[animation-delay:400ms]', 
  '[animation-delay:450ms]', '[animation-delay:500ms]', '[animation-delay:550ms]',
  '[animation-delay:600ms]', '[animation-delay:650ms]', '[animation-delay:700ms]'
];

export default function LuxurySection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isAutoPlaying) {
      intervalRef.current = setInterval(() => {
        setActiveSlide((prev) => (prev + 1) % editorialSlides.length);
      }, 5000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isAutoPlaying]);

  const handleSlideClick = (index: number) => {
    setActiveSlide(index);
    setIsAutoPlaying(false);
    // Resume autoplay after 10 seconds
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <SectionWrapper id="luxury">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-mise-gold text-sm font-medium uppercase tracking-widest">
            <Sparkles className="w-4 h-4" />
            The Luxury Wing
          </span>
          <h2 className="mt-4 text-section-title font-display font-bold text-mise-pearl">
            Where Prestige <span className="text-gradient-gold italic">Finds Its Home</span>
          </h2>
          <div className="divider-gold" />
          <p className="text-mise-slate text-lg max-w-2xl mx-auto font-light">
            The only destination in the greater New York metropolitan area where the world&apos;s most coveted 
            luxury houses converge — creating an address unlike any other.
          </p>
        </div>

        {/* Editorial Carousel */}
        <div className="mb-16">
          <div className="relative overflow-hidden rounded-2xl">
            {editorialSlides.map((slide, i) => (
              <div
                key={i}
                className={`transition-all duration-700 ${
                  activeSlide === i ? 'opacity-100 relative' : 'opacity-0 absolute inset-0'
                }`}
              >
                <div className={`relative bg-gradient-to-br ${slide.accent} p-10 md:p-16 lg:p-20 rounded-2xl border border-mise-gold/10 overflow-hidden`}>
                  {/* Ambient Video Background */}
                  {activeSlide === i && (
                    <video
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-luminosity"
                    >
                      <source src="https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4" type="video/mp4" />
                    </video>
                  )}

                  {/* Background Image Overlay */}
                  <img 
                    src="/assets/luxury_wing.png" 
                    alt="Luxury Shopping Wing" 
                    className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay"
                  />
                  
                  {/* Background decoration */}
                  <div className="absolute top-6 right-6 text-mise-gold/10 z-0">
                    {slide.icon && React.cloneElement(slide.icon as React.ReactElement, { className: 'w-32 h-32' })}
                  </div>
                  
                  <div className="relative z-10 max-w-2xl">
                    <div className="text-mise-gold mb-4">{slide.icon}</div>
                    <h3 className="text-3xl md:text-4xl font-display font-bold text-mise-pearl mb-4">
                      {slide.title}
                    </h3>
                    <p className="text-mise-slate text-lg leading-relaxed mb-8">
                      {slide.description}
                    </p>
                    <div className="flex items-center gap-1 text-mise-gold/60 text-sm">
                      <span>{i + 1}</span>
                      <span>/</span>
                      <span>{editorialSlides.length}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Slide indicators */}
          <div className="flex items-center justify-center gap-3 mt-6">
            {editorialSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => handleSlideClick(i)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  activeSlide === i ? 'w-10 bg-mise-gold' : 'w-4 bg-mise-gold/20 hover:bg-mise-gold/40'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Brand Logo Grid */}
        <div className="mb-12">
          <h3 className="text-center text-lg font-display font-semibold text-mise-pearl mb-8">
            Flagship Brands in Residence
          </h3>
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {luxuryBrands.map((brand, i) => (
              <div
                key={brand}
                className={`glass-card glass-card-hover p-5 flex items-center justify-center text-center group cursor-default ${brandDelayClasses[i % brandDelayClasses.length]}`}
              >
                <div>
                  <div className="text-2xl font-display font-bold text-mise-gold/40 group-hover:text-mise-gold transition-colors duration-300 mb-1">
                    {brand.charAt(0)}
                  </div>
                  <span className="text-mise-slate text-xs group-hover:text-mise-pearl transition-colors duration-300">
                    {brand}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Positioning Statement */}
        <div className="text-center mb-10">
          <blockquote className="text-2xl md:text-3xl font-display italic text-mise-pearl/80 max-w-3xl mx-auto leading-relaxed">
            &ldquo;The only address in the region where global luxury brands anchor their East Coast flagship presence.&rdquo;
          </blockquote>
          <div className="divider-gold" />
        </div>

        {/* CTA */}
        <div className="text-center">
          <CTAButton href="#events" size="lg">
            Inquire About Flagship Spaces
          </CTAButton>
        </div>
      </div>
    </SectionWrapper>
  );
}
