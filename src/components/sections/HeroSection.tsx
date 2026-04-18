'use client';

import React, { useEffect, useState, useRef } from 'react';
import { ChevronDown, Play } from 'lucide-react';
import propertyData from '@/lib/data/property.json';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const delayClasses = ['delay-[600ms]', 'delay-[700ms]', 'delay-[800ms]', 'delay-[900ms]', 'delay-[1000ms]', 'delay-[1100ms]'];

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  useGSAP(() => {
    if (!heroRef.current || !contentRef.current) return;
    
    // Parallax 3D effect on mouse move
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const xPos = (e.clientX / innerWidth - 0.5);
      const yPos = (e.clientY / innerHeight - 0.5);

      gsap.to(contentRef.current, {
        rotationY: xPos * 10,
        rotationX: -yPos * 10,
        x: xPos * 30,
        y: yPos * 30,
        ease: "power2.out",
        duration: 1,
        transformPerspective: 1000
      });
    };

    heroRef.current.addEventListener('mousemove', handleMouseMove);
    
    // Optional mobile cleanup
    return () => {
      heroRef.current?.removeEventListener('mousemove', handleMouseMove);
    };
  }, { scope: heroRef });

  const handleScrollDown = () => {
    document.querySelector('#why')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={heroRef} id="hero" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-mise-navy-dark">
        {/* Cinematic Video Loop */}
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/assets/hero_bg.png"
          className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-luminosity"
        >
          <source src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4" type="video/mp4" />
        </video>

        {/* Hero Background Image (Fallback/Poster) */}
        <img 
          src="/assets/hero_bg.png" 
          alt="American Dream Mall" 
          className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay hidden md:block"
        />
        
        {/* Gradient base */}
        <div className="absolute inset-0 bg-gradient-to-br from-mise-navy/80 via-mise-navy-mid/80 to-mise-navy-light/80" />
        
        {/* Animated gradient orbs */}
        <div
          className="absolute w-[800px] h-[800px] rounded-full opacity-30 blur-[120px] bg-[radial-gradient(circle,_#ebd699_0%,_transparent_70%)] top-[10%] -right-[10%]"
        />
        <div
          className="absolute w-[600px] h-[600px] rounded-full opacity-20 blur-[100px] bg-[radial-gradient(circle,_#a6c0d0_0%,_transparent_70%)] bottom-[5%] -left-[5%]"
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full opacity-20 blur-[80px] bg-[radial-gradient(circle,_#c9a84c_0%,_transparent_70%)] top-[50%] left-[40%] animate-[float_8s_ease-in-out_infinite]"
        />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(rgba(201,168,76,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(201,168,76,0.4)_1px,transparent_1px)] bg-[length:60px_60px]"
        />

        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-mise-navy via-transparent to-mise-navy/30" />
      </div>

      {/* Content */}
      <div ref={contentRef} className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-10 text-center will-change-transform [transform-style:preserve-3d]"
      >
        {/* Eyebrow */}
        <div className={`transition-all duration-1000 delay-300 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-mise-gold/10 border border-mise-gold/20 rounded-full text-mise-gold text-xs font-medium tracking-wider uppercase">
            <span className="w-1.5 h-1.5 bg-mise-gold rounded-full animate-pulse" />
            East Rutherford, New Jersey
          </span>
        </div>

        {/* Headline */}
        <h1 className={`mt-8 font-display font-bold leading-[1.05] tracking-tight transition-all duration-1000 delay-500 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="block text-hero text-mise-pearl">
            {propertyData.heroHeadline.split(' ').map((word, i) => (
              <span
                key={i}
                className={`inline-block transition-all duration-700 ${delayClasses[i % delayClasses.length]}`}
              >
                {word === 'Destination' || word === 'Retail' ? (
                  <span className="text-gradient-gold">{word}</span>
                ) : (
                  word
                )}
                {'\u00A0'}
              </span>
            ))}
          </span>
        </h1>

        {/* Sub headline */}
        <p className={`mt-6 text-lg md:text-xl lg:text-2xl text-mise-slate max-w-3xl mx-auto font-light leading-relaxed transition-all duration-1000 delay-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {propertyData.heroSubheadline}
        </p>

        {/* CTAs */}
        <div className={`mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-900 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <a
            href="#why"
            onClick={(e) => { e.preventDefault(); handleScrollDown(); }}
            className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-mise-gold via-mise-gold-light to-mise-gold text-white font-semibold rounded-xl text-base transition-all duration-300 hover:shadow-xl hover:shadow-mise-gold/25 hover:scale-[1.03] active:scale-95 relative overflow-hidden"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer bg-[length:200%_100%] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="relative z-10 text-mise-pearl-dark">Explore the Experience</span>
            <ChevronDown className="relative z-10 w-5 h-5 transition-transform group-hover:translate-y-1 text-mise-pearl-dark" />
          </a>
          <a
            href="#events"
            onClick={(e) => { e.preventDefault(); document.querySelector('#events')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="inline-flex items-center gap-3 px-8 py-4 border-2 border-mise-gold text-mise-gold font-semibold rounded-xl text-base transition-all duration-300 hover:bg-mise-gold/10"
          >
            <Play className="w-4 h-4" />
            Book a Tour
          </a>
        </div>

        {/* Stats preview */}
        <div className={`mt-16 flex flex-wrap items-center justify-center gap-8 md:gap-16 transition-all duration-1000 delay-[1100ms] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {[
            { value: '3M', label: 'Sq Ft' },
            { value: '450+', label: 'Tenants' },
            { value: '40M+', label: 'Annual Visitors' },
            { value: '15+', label: 'Attractions' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-display text-2xl md:text-3xl font-bold text-mise-gold-dark">{stat.value}</div>
              <div className="text-mise-slate text-xs uppercase tracking-wider mt-1 font-semibold">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-10 transition-all duration-1000 delay-[1300ms] ${loaded ? 'opacity-100' : 'opacity-0'}`}>
        <button
          onClick={handleScrollDown}
          className="flex flex-col items-center gap-2 text-mise-slate hover:text-mise-gold transition-colors group"
          aria-label="Scroll to explore"
        >
          <span className="text-xs tracking-widest uppercase font-semibold">Scroll</span>
          <div className="w-6 h-10 border-2 border-current rounded-full flex items-start justify-center p-1.5">
            <div className="w-1 h-2.5 bg-current rounded-full animate-bounce" />
          </div>
        </button>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-mise-navy-light to-transparent z-[5]" />
    </section>
  );
}
