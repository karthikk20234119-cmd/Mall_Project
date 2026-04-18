'use client';

import React, { useState } from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import CTAButton from '@/components/ui/CTAButton';
import propertyData from '@/lib/data/property.json';
import {
  Building2, Users, Store, Car, UtensilsCrossed, TrendingUp,
  MapPin, Train, Plane, Bus
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Building2: <Building2 className="w-6 h-6" />,
  Users: <Users className="w-6 h-6" />,
  Store: <Store className="w-6 h-6" />,
  Car: <Car className="w-6 h-6" />,
  UtensilsCrossed: <UtensilsCrossed className="w-6 h-6" />,
  TrendingUp: <TrendingUp className="w-6 h-6" />,
  Train: <Train className="w-5 h-5" />,
  Plane: <Plane className="w-5 h-5" />,
  Bus: <Bus className="w-5 h-5" />,
};

const statDelayClasses = [
  '[animation-delay:0ms]', '[animation-delay:100ms]', '[animation-delay:200ms]',
  '[animation-delay:300ms]', '[animation-delay:400ms]', '[animation-delay:500ms]'
];

const widthClasses = ['w-[33%]', 'w-[66%]', 'w-[99%]'];

export default function WhySection() {
  const [activeRing, setActiveRing] = useState<number | null>(null);

  return (
    <SectionWrapper id="why">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-mise-gold text-sm font-medium uppercase tracking-widest">Why This Property</span>
          <h2 className="mt-4 text-section-title font-display font-bold text-mise-pearl">
            Scale That Speaks <span className="text-gradient-gold">For Itself</span>
          </h2>
          <div className="divider-gold" />
          <p className="text-mise-slate text-lg max-w-2xl mx-auto">
            American Dream is not just a mall — it&apos;s a destination ecosystem. With unmatched scale, 
            location, and demographic reach, it commands attention from every brand category.
          </p>
        </div>

        {/* Stat Counters Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-20">
          {propertyData.stats.map((stat, i) => (
            <div key={stat.id} className={`glass-card glass-card-hover p-6 text-center ${statDelayClasses[i % statDelayClasses.length]}`}
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-mise-gold/10 flex items-center justify-center text-mise-gold">
                {iconMap[stat.icon] || <Building2 className="w-6 h-6" />}
              </div>
              <AnimatedCounter
                target={stat.value}
                prefix={stat.prefix || ''}
                suffix={stat.suffix}
                label={stat.label}
                description={stat.description}
              />
            </div>
          ))}
        </div>

        {/* Map & Demographics */}
        <div className="grid lg:grid-cols-2 gap-10 mb-16">
          {/* SVG Catchment Map */}
          <div className="glass-card p-8 flex flex-col items-center justify-center">
            <h3 className="text-xl font-display font-semibold text-mise-pearl mb-6">Interactive Catchment Area</h3>
            <div className="relative w-full max-w-md aspect-square">
              {/* Concentric rings */}
              <svg viewBox="0 0 400 400" className="w-full h-full">
                {/* Outer ring - 50 miles (Index 0) */}
                <circle 
                  cx="200" cy="200" r="180" fill="none" 
                  stroke={activeRing === 0 || activeRing === null ? "rgba(201, 168, 76, 0.4)" : "rgba(201, 168, 76, 0.1)"} 
                  strokeWidth={activeRing === 0 ? "2" : "1"} 
                  strokeDasharray="8 4"
                  className="transition-all duration-300 pointer-events-none"
                >
                  <animate attributeName="r" values="175;180;175" dur="4s" repeatCount="indefinite" />
                </circle>
                <circle 
                  cx="200" cy="200" r="180" 
                  fill={activeRing === 0 ? "rgba(201, 168, 76, 0.1)" : "rgba(201, 168, 76, 0.03)"} 
                  className="transition-all duration-300 cursor-pointer"
                  onMouseEnter={() => setActiveRing(0)}
                  onMouseLeave={() => setActiveRing(null)}
                />
                
                {/* Mid ring - 25 miles (Index 1) */}
                <circle 
                  cx="200" cy="200" r="120" fill="none" 
                  stroke={activeRing === 1 || activeRing === null ? "rgba(201, 168, 76, 0.5)" : "rgba(201, 168, 76, 0.2)"} 
                  strokeWidth={activeRing === 1 ? "2.5" : "1.5"} 
                  strokeDasharray="6 3"
                  className="transition-all duration-300 pointer-events-none"
                >
                  <animate attributeName="r" values="117;120;117" dur="3s" repeatCount="indefinite" />
                </circle>
                <circle 
                  cx="200" cy="200" r="120" 
                  fill={activeRing === 1 ? "rgba(201, 168, 76, 0.15)" : "rgba(201, 168, 76, 0.05)"} 
                  className="transition-all duration-300 cursor-pointer"
                  onMouseEnter={() => setActiveRing(1)}
                  onMouseLeave={() => setActiveRing(null)}
                />
                
                {/* Inner ring - 10 miles (Index 2) */}
                <circle 
                  cx="200" cy="200" r="60" fill="none" 
                  stroke={activeRing === 2 || activeRing === null ? "rgba(201, 168, 76, 0.8)" : "rgba(201, 168, 76, 0.4)"} 
                  strokeWidth={activeRing === 2 ? "3" : "2"}
                  className="transition-all duration-300 pointer-events-none"
                >
                  <animate attributeName="r" values="58;60;58" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle 
                  cx="200" cy="200" r="60" 
                  fill={activeRing === 2 ? "rgba(201, 168, 76, 0.3)" : "rgba(201, 168, 76, 0.08)"} 
                  className="transition-all duration-300 cursor-pointer"
                  onMouseEnter={() => setActiveRing(2)}
                  onMouseLeave={() => setActiveRing(null)}
                />
                
                {/* Center pin */}
                <circle cx="200" cy="200" r="8" fill="#c9a84c" className="pointer-events-none">
                  <animate attributeName="r" values="7;9;7" dur="1.5s" repeatCount="indefinite" />
                </circle>
                <circle cx="200" cy="200" r="4" fill="#ffffff" className="pointer-events-none" />

                {/* Labels */}
                <text x="200" y="48" textAnchor="middle" fill={activeRing === 0 ? "#c9a84c" : "#64748b"} fontSize="11" fontFamily="Inter" className="transition-colors duration-300 pointer-events-none font-medium">50-mile radius</text>
                <text x="200" y="100" textAnchor="middle" fill={activeRing === 1 ? "#c9a84c" : "#64748b"} fontSize="11" fontFamily="Inter" className="transition-colors duration-300 pointer-events-none font-medium">25-mile radius</text>
                <text x="200" y="160" textAnchor="middle" fill={activeRing === 2 ? "#c9a84c" : "#a68a3a"} fontSize="11" fontFamily="Inter" className="transition-colors duration-300 pointer-events-none font-medium">10-mile radius</text>

                {/* Location markers */}
                <g transform="translate(280, 150)" className="pointer-events-none">
                  <circle r="4" fill="#94a3b8" />
                  <text x="10" y="4" fill="#475569" fontSize="10" fontFamily="Inter">NYC</text>
                </g>
                <g transform="translate(160, 240)" className="pointer-events-none">
                  <circle r="3" fill="#94a3b8" />
                  <text x="8" y="4" fill="#475569" fontSize="9" fontFamily="Inter">Newark</text>
                </g>
                <g transform="translate(310, 100)" className="pointer-events-none">
                  <circle r="3" fill="#94a3b8" />
                  <text x="8" y="4" fill="#475569" fontSize="9" fontFamily="Inter">Stamford</text>
                </g>
              </svg>
            </div>
          </div>

          {/* Demographic Rings */}
          <div className="space-y-4">
            <h3 className="text-xl font-display font-semibold text-mise-pearl mb-6">Demographic Reach</h3>
            {propertyData.demographics.map((ring, i) => (
              <div 
                key={i} 
                className={`glass-card p-6 transition-all duration-300 cursor-pointer ${activeRing === i ? 'border-mise-gold/50 bg-mise-gold/5 transform scale-[1.02]' : 'hover:border-mise-gold/30 hover:bg-white/5'}`}
                onMouseEnter={() => setActiveRing(i)}
                onMouseLeave={() => setActiveRing(null)}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${i === 0 ? 'bg-mise-gold' : i === 1 ? 'bg-mise-gold-light' : 'bg-mise-gold-dark'} ${activeRing === i ? 'animate-pulse' : ''}`} />
                    <span className="font-semibold text-mise-pearl">{ring.radius}</span>
                  </div>
                  <span className={`font-display font-bold text-xl transition-colors ${activeRing === i ? 'text-mise-gold-light' : 'text-mise-gold'}`}>{ring.population}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-mise-slate">{ring.description}</span>
                  <span className="text-mise-gold/70 font-medium">HHI {ring.medianHHI}</span>
                </div>
                {/* Progress bar */}
                <div className="mt-3 h-1.5 bg-mise-navy-mid rounded-full overflow-hidden border border-slate-200/10">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r from-mise-gold to-mise-gold-light transition-all duration-1000 ${widthClasses[i % widthClasses.length]}`}
                  />
                </div>
              </div>
            ))}

            {/* Transport Access */}
            <div className="mt-8">
              <h3 className="text-lg font-display font-semibold text-mise-pearl mb-4">Transportation Access</h3>
              <div className="grid grid-cols-2 gap-3">
                {propertyData.transport.map((t, i) => (
                  <div key={i} className="glass-card p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-mise-gold/10 flex items-center justify-center text-mise-gold">
                      {iconMap[t.icon] || <MapPin className="w-5 h-5" />}
                    </div>
                    <div>
                      <div className="text-mise-pearl text-sm font-medium">{t.mode}</div>
                      <div className="text-mise-slate text-xs">{t.distance}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <CTAButton href="#events" variant="secondary" size="lg">
            Download Demographic Report
          </CTAButton>
        </div>
      </div>
    </SectionWrapper>
  );
}
