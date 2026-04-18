/* eslint-disable jsx-a11y/aria-proptypes */
'use client';

import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import CTAButton from '@/components/ui/CTAButton';
import { useMISEStore } from '@/lib/store';
import attractionsData from '@/lib/data/attractions.json';
import { Sparkles, CircleDot, Snowflake, Fish, Waves, Zap } from 'lucide-react';

const tabIcons: Record<string, React.ReactNode> = {
  nickelodeon: <Zap className="w-5 h-5" />,
  dreamworks: <Waves className="w-5 h-5" />,
  bigsnow: <Snowflake className="w-5 h-5" />,
  sealife: <Fish className="w-5 h-5" />,
  dreamwheel: <CircleDot className="w-5 h-5" />,
};

const bgAccentClasses: Record<string, string> = {
  nickelodeon: 'bg-[linear-gradient(135deg,rgba(255,111,0,0.15)_0%,transparent_50%)]',
  dreamworks: 'bg-[linear-gradient(135deg,rgba(14,165,233,0.15)_0%,transparent_50%)]',
  bigsnow: 'bg-[linear-gradient(135deg,rgba(56,189,248,0.15)_0%,transparent_50%)]',
  sealife: 'bg-[linear-gradient(135deg,rgba(6,182,212,0.15)_0%,transparent_50%)]',
  dreamwheel: 'bg-[linear-gradient(135deg,rgba(168,85,247,0.15)_0%,transparent_50%)]',
};

const taglineClasses: Record<string, string> = {
  nickelodeon: 'bg-[#ff6f00]/20 text-[#ff6f00]',
  dreamworks: 'bg-[#0ea5e9]/20 text-[#0ea5e9]',
  bigsnow: 'bg-[#38bdf8]/20 text-[#38bdf8]',
  sealife: 'bg-[#06b6d4]/20 text-[#06b6d4]',
  dreamwheel: 'bg-[#a855f7]/20 text-[#a855f7]',
};

const dotClasses: Record<string, string> = {
  nickelodeon: 'bg-[#ff6f00]',
  dreamworks: 'bg-[#0ea5e9]',
  bigsnow: 'bg-[#38bdf8]',
  sealife: 'bg-[#06b6d4]',
  dreamwheel: 'bg-[#a855f7]',
};

const statClasses: Record<string, string> = {
  nickelodeon: 'text-[#ff6f00]',
  dreamworks: 'text-[#0ea5e9]',
  bigsnow: 'text-[#38bdf8]',
  sealife: 'text-[#06b6d4]',
  dreamwheel: 'text-[#a855f7]',
};

export default function AttractionsSection() {
  const { activeAttractionTab, setActiveAttractionTab } = useMISEStore();

  const activeAttraction = attractionsData.attractions.find((a) => a.id === activeAttractionTab) || attractionsData.attractions[0];

  return (
    <SectionWrapper id="attractions">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-mise-gold text-sm font-medium uppercase tracking-widest">
            <Sparkles className="w-4 h-4" />
            Attractions & Entertainment
          </span>
          <h2 className="mt-4 text-section-title font-display font-bold text-mise-pearl">
            An Entertainment Empire <span className="text-gradient-gold">Under One Roof</span>
          </h2>
          <div className="divider-gold" />
          <p className="text-mise-slate text-lg max-w-3xl mx-auto">
            {attractionsData.differentiator}
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10" role="tablist">
          {attractionsData.attractions.map((attraction) => (
            <button
              key={attraction.id}
              role="tab"
              {...{ 'aria-selected': activeAttractionTab === attraction.id }}
              aria-controls={`panel-${attraction.id}`}
              onClick={() => setActiveAttractionTab(attraction.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeAttractionTab === attraction.id
                  ? 'bg-mise-gold text-mise-navy shadow-lg shadow-mise-gold/20'
                  : 'glass-card text-mise-slate hover:text-mise-pearl hover:border-mise-gold/30'
              }`}
            >
              {tabIcons[attraction.id]}
              <span className="hidden sm:inline">{attraction.name.split(' ').slice(0, 2).join(' ')}</span>
              <span className="sm:hidden">{attraction.name.split(' ')[0]}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div
          id={`panel-${activeAttraction.id}`}
          role="tabpanel"
          className="transition-all duration-500"
        >
          <div className="glass-card overflow-hidden">
            {/* Header with gradient accent */}
            <div
              className={`relative p-8 md:p-12 lg:p-16 ${bgAccentClasses[activeAttraction.id] || ''}`}
            >
              {/* Active Attraction Video Loop */}
              <video
                key={activeAttraction.id}
                autoPlay
                muted
                loop
                playsInline
                poster="/assets/attractions.png"
                className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity z-0"
              >
                <source src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4" type="video/mp4" />
              </video>

              {/* Background Image Overlay (Fallback) */}
              <div className="absolute inset-0 opacity-10 mix-blend-overlay z-0">
                <img 
                  src="/assets/attractions.png" 
                  alt="Entertainment Theme Park" 
                  className="w-full h-full object-cover" 
                />
              </div>

              {/* Background icon */}
              <div className="absolute top-6 right-6 opacity-5 z-0">
                {tabIcons[activeAttraction.id] &&
                  React.cloneElement(tabIcons[activeAttraction.id] as React.ReactElement, {
                    className: 'w-40 h-40',
                  })}
              </div>

              <div className="grid lg:grid-cols-2 gap-10 relative z-10">
                {/* Left: Info */}
                <div>
                  <div
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-4 ${taglineClasses[activeAttraction.id] || ''}`}
                  >
                    {activeAttraction.tagline}
                  </div>
                  <h3 className="text-3xl md:text-4xl font-display font-bold text-mise-pearl mb-4">
                    {activeAttraction.name}
                  </h3>
                  <p className="text-mise-slate text-lg leading-relaxed mb-8">
                    {activeAttraction.description}
                  </p>

                  {/* Highlights */}
                  <div className="space-y-3">
                    {activeAttraction.highlights.map((highlight, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div
                          className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${dotClasses[activeAttraction.id] || ''}`}
                        />
                        <span className="text-mise-pearl/80 text-sm">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Stats Grid */}
                <div className="grid grid-cols-2 gap-4 self-center">
                  {activeAttraction.stats.map((stat, i) => (
                    <div
                      key={i}
                      className="glass-card p-6 text-center group"
                    >
                      <div
                        className={`text-2xl md:text-3xl font-display font-bold mb-1 transition-colors duration-300 ${statClasses[activeAttraction.id] || ''}`}
                      >
                        {stat.value}
                      </div>
                      <div className="text-mise-slate text-xs uppercase tracking-wider">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Differentiator banner */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 px-8 py-4 glass-card border-mise-gold/20">
            <Sparkles className="w-5 h-5 text-mise-gold" />
            <span className="text-mise-pearl font-display font-semibold">
              {attractionsData.totalAttractions}+ unique attractions — unmatched in North America
            </span>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <CTAButton href="#events" size="lg">
            Partner With Our Entertainment Venues
          </CTAButton>
        </div>
      </div>
    </SectionWrapper>
  );
}
