'use client';

import { ArrowLeft, Home } from 'lucide-react';
import CTAButton from '@/components/ui/CTAButton';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-mise-navy flex items-center justify-center px-6">
      <div className="text-center max-w-lg">
        {/* 404 Number */}
        <div className="relative mb-8">
          <span className="text-[10rem] md:text-[14rem] font-display font-bold text-mise-gold/5 leading-none select-none">
            404
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-mise-gold to-mise-gold-dark flex items-center justify-center">
              <Home className="w-8 h-8 text-mise-navy" />
            </div>
          </div>
        </div>

        <h1 className="text-3xl md:text-4xl font-display font-bold text-mise-pearl mb-4">
          Page Not Found
        </h1>
        <p className="text-mise-slate text-lg mb-8 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. 
          Let&apos;s get you back to the experience.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <CTAButton href="/" icon={false}>
            <ArrowLeft className="w-4 h-4" />
            Back to MISE
          </CTAButton>
          <CTAButton href="/#events" variant="secondary">
            Contact Us
          </CTAButton>
        </div>
      </div>
    </div>
  );
}
