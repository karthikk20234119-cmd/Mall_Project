'use client';

import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import CTAButton from '@/components/ui/CTAButton';
import { useMISEStore } from '@/lib/store';
import diningData from '@/lib/data/dining.json';
import { Wine, UtensilsCrossed, Cookie, GlassWater, IceCream, Globe, Utensils } from 'lucide-react';

const categoryIcons: Record<string, React.ReactNode> = {
  'fine-dining': <Wine className="w-5 h-5" />,
  'casual': <UtensilsCrossed className="w-5 h-5" />,
  'fast-casual': <Cookie className="w-5 h-5" />,
  'bar-lounge': <GlassWater className="w-5 h-5" />,
  'dessert': <IceCream className="w-5 h-5" />,
  'international': <Globe className="w-5 h-5" />,
};

const priceColors: Record<string, string> = {
  '$': 'text-emerald-400',
  '$$': 'text-mise-gold-light',
  '$$$': 'text-mise-gold',
  '$$$$': 'text-amber-400',
};

const delayClasses = [
  '[animation-delay:0ms]', '[animation-delay:80ms]', '[animation-delay:160ms]',
  '[animation-delay:240ms]', '[animation-delay:320ms]', '[animation-delay:400ms]',
  '[animation-delay:480ms]', '[animation-delay:560ms]', '[animation-delay:640ms]',
  '[animation-delay:720ms]', '[animation-delay:800ms]', '[animation-delay:880ms]',
  '[animation-delay:960ms]', '[animation-delay:1040ms]', '[animation-delay:1120ms]',
  '[animation-delay:1200ms]', '[animation-delay:1280ms]', '[animation-delay:1360ms]'
];

export default function DiningSection() {
  const { activeDiningCategory, setActiveDiningCategory } = useMISEStore();

  const filteredRestaurants = activeDiningCategory === 'all'
    ? diningData.restaurants
    : diningData.restaurants.filter((r) => r.category === activeDiningCategory);

  return (
    <SectionWrapper id="dining" darkBg>
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-mise-gold text-sm font-medium uppercase tracking-widest">Dining & Lifestyle</span>
          <h2 className="mt-4 text-section-title font-display font-bold text-mise-pearl">
            Flavors That <span className="text-gradient-gold">Draw Crowds</span>
          </h2>
          <div className="divider-gold" />
          <p className="text-mise-slate text-lg max-w-2xl mx-auto">
            From Michelin-level fine dining to Instagram-famous quick bites — {diningData.totalConcepts}+ dining 
            concepts across {diningData.cuisineCategories}+ cuisine categories make food a destination unto itself.
          </p>
        </div>

        {/* Featured Dining Image */}
        <div className="mb-16 relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden border border-mise-gold/20 shadow-2xl shadow-mise-gold/5">
          <img 
            src="/assets/dining.png" 
            alt="Elevated Dining Experience" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-mise-navy via-mise-navy/40 to-transparent" />
          <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 z-10">
            <span className="px-3 py-1 bg-mise-gold text-mise-navy text-xs font-bold uppercase tracking-wider rounded-full mb-3 inline-block">Featured</span>
            <h3 className="text-2xl md:text-3xl font-display font-bold text-white">A Taste of Elegance</h3>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 mb-12">
          <div className="text-center">
            <div className="font-display text-3xl font-bold text-mise-gold">{diningData.totalConcepts}+</div>
            <div className="text-mise-slate text-sm">Dining Concepts</div>
          </div>
          <div className="w-px h-10 bg-mise-gold/20 hidden md:block" />
          <div className="text-center">
            <div className="font-display text-3xl font-bold text-mise-gold">{diningData.cuisineCategories}+</div>
            <div className="text-mise-slate text-sm">Cuisine Categories</div>
          </div>
          <div className="w-px h-10 bg-mise-gold/20 hidden md:block" />
          <div className="text-center">
            <div className="font-display text-3xl font-bold text-mise-gold">3</div>
            <div className="text-mise-slate text-sm">Dining Districts</div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <button
            onClick={() => setActiveDiningCategory('all')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
              activeDiningCategory === 'all'
                ? 'bg-mise-gold text-mise-navy'
                : 'bg-mise-navy-mid text-mise-slate hover:text-mise-pearl hover:bg-mise-navy-mid/80 border border-mise-gold/10'
            }`}
          >
            <Utensils className="w-4 h-4" />
            All
          </button>
          {diningData.categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveDiningCategory(cat.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeDiningCategory === cat.id
                  ? 'bg-mise-gold text-mise-navy'
                  : 'bg-mise-navy-mid text-mise-slate hover:text-mise-pearl hover:bg-mise-navy-mid/80 border border-mise-gold/10'
              }`}
            >
              {categoryIcons[cat.id]}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Restaurant Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {filteredRestaurants.map((restaurant, i) => (
            <div
              key={restaurant.name}
              className={`glass-card glass-card-hover p-6 group ${delayClasses[i % delayClasses.length]}`}
            >
              {/* Category badge + price */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-mise-gold/70">
                  {categoryIcons[restaurant.category]}
                  <span className="text-xs uppercase tracking-wider">
                    {restaurant.category.replace('-', ' ')}
                  </span>
                </div>
                {restaurant.priceRange && (
                  <span className={`text-sm font-medium ${priceColors[restaurant.priceRange] || 'text-mise-slate'}`}>
                    {restaurant.priceRange}
                  </span>
                )}
              </div>

              {/* Name & Description */}
              <h4 className="text-xl font-display font-semibold text-mise-pearl mb-2 group-hover:text-mise-gold transition-colors duration-300">
                {restaurant.name}
              </h4>
              <p className="text-mise-slate text-sm leading-relaxed mb-3">
                {restaurant.description}
              </p>

              {/* Cuisine tag */}
              {restaurant.cuisine && (
                <span className="inline-block px-3 py-1 bg-mise-gold/5 border border-mise-gold/10 text-mise-gold/60 text-xs rounded-lg">
                  {restaurant.cuisine}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filteredRestaurants.length === 0 && (
          <div className="text-center py-16">
            <p className="text-mise-slate text-lg">No restaurants found in this category.</p>
          </div>
        )}

        {/* CTA */}
        <div className="text-center">
          <CTAButton href="#events" size="lg">
            View F&B Leasing Packages
          </CTAButton>
        </div>
      </div>
    </SectionWrapper>
  );
}
