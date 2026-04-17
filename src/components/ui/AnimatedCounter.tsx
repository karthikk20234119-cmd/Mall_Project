'use client';

import React, { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AnimatedCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  label: string;
  description?: string;
  className?: string;
}

export default function AnimatedCounter({
  target,
  prefix = '',
  suffix = '',
  duration = 2,
  label,
  description,
  className = '',
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const counterRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!counterRef.current) return;

    ScrollTrigger.create({
      trigger: counterRef.current,
      start: 'top 85%',
      onEnter: () => {
        if (!hasAnimated) {
          setHasAnimated(true);
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: duration,
            ease: 'power3.out',
            onUpdate: () => {
              setCount(Math.round(obj.val));
            }
          });
        }
      }
    });
  }, { scope: counterRef, dependencies: [hasAnimated, target, duration] });

  const formattedCount = target >= 1000 && target < 1000000
    ? count.toLocaleString()
    : count.toString();

  return (
    <div ref={counterRef} className={`text-center group ${className}`}>
      <div className={`font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-2 transition-all duration-500 ${hasAnimated ? 'text-mise-gold animate-counter-glow' : 'text-mise-slate'}`}>
        {prefix}{formattedCount}{suffix}
      </div>
      <div className="text-mise-pearl font-semibold text-sm md:text-base mb-1">{label}</div>
      {description && (
        <div className="text-mise-slate text-xs md:text-sm max-w-[200px] mx-auto">{description}</div>
      )}
    </div>
  );
}
