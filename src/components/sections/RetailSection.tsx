'use client';

import React, { useEffect, useRef, useState } from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import CTAButton from '@/components/ui/CTAButton';
import tenantData from '@/lib/data/tenants.json';

const donutDelayClasses = [
  '[animation-delay:0ms]', '[animation-delay:200ms]', '[animation-delay:400ms]', 
  '[animation-delay:600ms]', '[animation-delay:800ms]', '[animation-delay:1000ms]'
];

const categoryColors: Record<string, string> = {
  "Entertainment & Attractions": "bg-[#c9a84c]",
  "Fashion & Apparel": "bg-[#e0c97f]",
  "Food & Beverage": "bg-[#a68a3a]",
  "Lifestyle & Specialty": "bg-[#8b7355]",
  "Health & Wellness": "bg-[#d4c5a0]"
};

export default function RetailSection() {
  const [occupancyAnimated, setOccupancyAnimated] = useState(false);
  const [occupancy, setOccupancy] = useState(0);
  const occRef = useRef<HTMLDivElement>(null);

  // Occupancy counter animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !occupancyAnimated) {
          setOccupancyAnimated(true);
          const start = Date.now();
          const duration = 1500;
          const tick = () => {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setOccupancy(Math.round(87 * eased));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );

    if (occRef.current) observer.observe(occRef.current);
    return () => observer.disconnect();
  }, [occupancyAnimated]);

  // Donut chart data
  const totalAngle = 360;
  let currentAngle = 0;
  const donutSegments = tenantData.categoryBreakdown.map((cat) => {
    const angle = (cat.percentage / 100) * totalAngle;
    const startAngle = currentAngle;
    currentAngle += angle;
    return { ...cat, startAngle, angle };
  });

  const polarToCartesian = (cx: number, cy: number, r: number, angle: number) => {
    const rad = (angle - 90) * (Math.PI / 180);
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  };

  const describeArc = (cx: number, cy: number, r: number, startAngle: number, endAngle: number) => {
    const start = polarToCartesian(cx, cy, r, endAngle);
    const end = polarToCartesian(cx, cy, r, startAngle);
    const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0;
    return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`;
  };

  return (
    <SectionWrapper id="retail" darkBg>
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-mise-gold text-sm font-medium uppercase tracking-widest">Retail Portfolio</span>
          <h2 className="mt-4 text-section-title font-display font-bold text-mise-pearl">
            A Tenant Mix <span className="text-gradient-gold">Built to Perform</span>
          </h2>
          <div className="divider-gold" />
          <p className="text-mise-slate text-lg max-w-2xl mx-auto">
            450+ tenants spanning luxury, mid-tier, dining, and entertainment — curated to capture every segment of the tri-state consumer.
          </p>
        </div>

        {/* Logo Marquee */}
        <div className="relative mb-16 overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-mise-navy to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-mise-navy to-transparent z-10" />
          
          <div className="flex animate-marquee hover:[animation-play-state:paused]">
            {[...tenantData.anchorTenants, ...tenantData.anchorTenants].map((tenant, i) => (
              <div
                key={`${tenant}-${i}`}
                className="flex-shrink-0 mx-6 px-8 py-4 glass-card flex items-center justify-center min-w-[160px]"
              >
                <span className="text-mise-pearl/70 font-medium text-sm whitespace-nowrap">{tenant}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Grid: Chart + Occupancy + Featured */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Donut Chart */}
          <div className="glass-card p-8 flex flex-col items-center">
            <h3 className="text-lg font-display font-semibold text-mise-pearl mb-6">Category Mix</h3>
            <div className="relative w-48 h-48">
              <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
                {donutSegments.map((seg, i) => (
                  <path
                    key={i}
                    d={describeArc(100, 100, 80, seg.startAngle, seg.startAngle + seg.angle - 1)}
                    fill="none"
                    stroke={seg.color}
                    strokeWidth="20"
                    strokeLinecap="round"
                    className={`transition-all duration-1000 ${donutDelayClasses[i % donutDelayClasses.length]}`}
                  />
                ))}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-display font-bold text-mise-gold">450+</span>
                <span className="text-mise-slate text-xs">Tenants</span>
              </div>
            </div>
            {/* Legend */}
            <div className="mt-6 space-y-2 w-full">
              {tenantData.categoryBreakdown.map((cat, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${categoryColors[cat.category] || 'bg-mise-gold'}`} />
                    <span className="text-mise-slate">{cat.category}</span>
                  </div>
                  <span className="text-mise-pearl font-medium">{cat.percentage}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Occupancy Rate */}
          <div ref={occRef} className="glass-card p-8 flex flex-col items-center justify-center">
            <h3 className="text-lg font-display font-semibold text-mise-pearl mb-6">Occupancy Rate</h3>
            <div className="relative w-48 h-48">
              <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
                {/* Background ring */}
                <circle cx="100" cy="100" r="80" fill="none" stroke="rgba(201, 168, 76, 0.1)" strokeWidth="16" />
                {/* Progress ring */}
                <circle
                  cx="100" cy="100" r="80"
                  fill="none"
                  stroke="url(#goldGradient)"
                  strokeWidth="16"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 80}`}
                  strokeDashoffset={`${2 * Math.PI * 80 * (1 - occupancy / 100)}`}
                  className="transition-all duration-1000"
                />
                <defs>
                  <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#c9a84c" />
                    <stop offset="100%" stopColor="#e0c97f" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-display font-bold text-mise-gold">{occupancy}%</span>
                <span className="text-mise-slate text-xs">Occupied</span>
              </div>
            </div>
            <p className="mt-6 text-mise-slate text-sm text-center">
              $643M gross revenue in 2024 — 52% YoY growth trajectory
            </p>
          </div>

          {/* Featured Tenants */}
          <div className="space-y-4">
            <h3 className="text-lg font-display font-semibold text-mise-pearl mb-2">Featured Tenants</h3>
            {tenantData.featured.map((tenant, i) => (
              <div key={i} className="glass-card glass-card-hover p-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-mise-gold/20 to-mise-gold/5 flex items-center justify-center font-display text-mise-gold text-xl font-bold flex-shrink-0">
                    {tenant.logoPlaceholder}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-mise-pearl">{tenant.name}</h4>
                      <span className="text-xs px-2 py-0.5 bg-mise-gold/10 text-mise-gold rounded-full capitalize">
                        {tenant.category}
                      </span>
                    </div>
                    <p className="text-mise-slate text-sm leading-relaxed">{tenant.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <CTAButton href="#events" size="lg">
            Explore Leasing Opportunities
          </CTAButton>
        </div>
      </div>
    </SectionWrapper>
  );
}
