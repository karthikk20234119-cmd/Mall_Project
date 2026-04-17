'use client';

import React from 'react';
import { ChevronRight } from 'lucide-react';

interface CTAButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
  pulse?: boolean;
  icon?: boolean;
  className?: string;
  type?: 'button' | 'submit';
}

export default function CTAButton({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  pulse = false,
  icon = true,
  className = '',
  type = 'button',
}: CTAButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-300 active:scale-95 relative overflow-hidden group';

  const variants = {
    primary:
      'bg-gradient-to-r from-mise-gold via-mise-gold-light to-mise-gold text-mise-navy hover:shadow-xl hover:shadow-mise-gold/25 hover:scale-[1.03]',
    secondary:
      'border-2 border-mise-gold/40 text-mise-gold hover:bg-mise-gold/10 hover:border-mise-gold hover:shadow-lg hover:shadow-mise-gold/10',
    ghost:
      'text-mise-pearl hover:text-mise-gold hover:bg-mise-pearl/5',
  };

  const sizes = {
    sm: 'px-5 py-2.5 text-sm',
    md: 'px-7 py-3.5 text-sm',
    lg: 'px-9 py-4 text-base',
  };

  const pulseClass = pulse ? 'animate-pulse-glow' : '';

  const content = (
    <>
      {/* Shimmer effect for primary buttons */}
      {variant === 'primary' && (
        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer bg-[length:200%_100%] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      )}
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {icon && <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={(e) => {
          if (href.startsWith('#')) {
            e.preventDefault();
            document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
          }
          onClick?.();
        }}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${pulseClass} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${pulseClass} ${className}`}
    >
      {content}
    </button>
  );
}
