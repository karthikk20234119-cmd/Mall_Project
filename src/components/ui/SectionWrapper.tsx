'use client';

import React, { useRef } from 'react';
import { useMISEStore } from '@/lib/store';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

interface SectionWrapperProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  darkBg?: boolean;
  noPadding?: boolean;
}

export default function SectionWrapper({ id, children, className = '', darkBg = false, noPadding = false }: SectionWrapperProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const setActiveSection = useMISEStore((state) => state.setActiveSection);

  useGSAP(() => {
    if (!sectionRef.current || !contentRef.current) return;
    
    // Setup ScrollTrigger for navigation active state
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top center',
      end: 'bottom center',
      onToggle: (self) => {
        if (self.isActive) setActiveSection(id);
      }
    });

    // Elegant Staggered 3D Parallax Animation
    const elements = contentRef.current.children;
    
    gsap.fromTo(elements,
      {
        y: 60,
        opacity: 0,
        rotationX: -10,
        transformPerspective: 1000,
      },
      {
        y: 0,
        opacity: 1,
        rotationX: 0,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          end: "top 30%",
          scrub: 1.5,
        }
      }
    );
  }, { scope: sectionRef, dependencies: [id, setActiveSection] });

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`relative ${
        darkBg ? 'bg-mise-navy' : 'bg-mise-navy-light'
      } ${noPadding ? '' : 'py-20 md:py-28 lg:py-32'} ${className}`}
    >
      <div ref={contentRef} className="will-change-transform h-full w-full [transform-style:preserve-3d]">
        {children}
      </div>
    </section>
  );
}
