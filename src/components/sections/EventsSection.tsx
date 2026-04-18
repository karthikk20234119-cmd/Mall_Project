'use client';

import React, { useState } from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import CTAButton from '@/components/ui/CTAButton';
import eventsData from '@/lib/data/events.json';
import { Calendar, Users, MapPin, Mic2, CheckCircle, Send, Sparkles, ArrowRight } from 'lucide-react';

const eventTypeIcons: Record<string, React.ReactNode> = {
  'Music': <Mic2 className="w-4 h-4" />,
  'Brand Activation': <Sparkles className="w-4 h-4" />,
  'Sports Entertainment': <Users className="w-4 h-4" />,
  'Live Show': <Mic2 className="w-4 h-4" />,
  'Fashion': <Sparkles className="w-4 h-4" />,
  'Extreme Sports': <Sparkles className="w-4 h-4" />,
  'K-Pop': <Mic2 className="w-4 h-4" />,
  'Family': <Users className="w-4 h-4" />,
};

export default function EventsSection() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    eventType: '',
    attendance: '',
    message: '',
  });

  const [step, setStep] = useState(1);
  const totalSteps = 3;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < totalSteps) {
      setStep(step + 1);
      return;
    }
    // Optimistic submit — no backend required for demo
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setStep(1);
      setFormData({ name: '', email: '', company: '', eventType: '', attendance: '', message: '' });
    }, 5000);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <SectionWrapper id="events" darkBg>
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-mise-gold text-sm font-medium uppercase tracking-widest">Events & Platform</span>
          <h2 className="mt-4 text-section-title font-display font-bold text-mise-pearl">
            A Global <span className="text-gradient-gold">Activation Platform</span>
          </h2>
          <div className="divider-gold" />
          <p className="text-mise-slate text-lg max-w-2xl mx-auto">
            More than a venue — American Dream is a platform for the world&apos;s biggest brands 
            to create unforgettable moments. From album launches to brand activations, 
            this is where culture happens.
          </p>
        </div>

        {/* Past Events Horizontal Scroll */}
        <div className="mb-16">
          <h3 className="text-xl font-display font-semibold text-mise-pearl mb-6">Notable Activations</h3>
          <div className="relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-mise-navy to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-mise-navy to-transparent z-10" />
            
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory px-4 [scrollbar-width:none]">
              {eventsData.pastEvents.map((event, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 w-72 snap-start glass-card glass-card-hover p-6 group"
                >
                  <div className="flex items-center gap-2 text-mise-gold/60 text-xs uppercase tracking-wider mb-3">
                    {eventTypeIcons[event.type] || <Sparkles className="w-4 h-4" />}
                    {event.type}
                  </div>
                  <h4 className="text-lg font-display font-semibold text-mise-pearl mb-2 group-hover:text-mise-gold transition-colors duration-300">
                    {event.name}
                  </h4>
                  <div className="flex items-center gap-2 text-mise-slate text-sm">
                    <span className="px-2 py-0.5 bg-mise-gold/10 text-mise-gold text-xs rounded-full">
                      {event.brand}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Venue Capacities */}
        <div className="mb-16">
          <h3 className="text-xl font-display font-semibold text-mise-pearl mb-6">Venue Portfolio</h3>
          <div className="grid md:grid-cols-2 gap-5">
            {eventsData.venues.map((venue, i) => (
              <div key={i} className="glass-card glass-card-hover p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="text-lg font-display font-semibold text-mise-pearl">{venue.venue}</h4>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="flex items-center gap-1.5 text-mise-gold text-sm">
                        <Users className="w-4 h-4" />
                        {venue.capacity}
                      </span>
                      {venue.sqft && (
                        <span className="flex items-center gap-1.5 text-mise-slate text-sm">
                          <MapPin className="w-4 h-4" />
                          {venue.sqft} sq ft
                        </span>
                      )}
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-mise-gold/30 group-hover:text-mise-gold transition-colors" />
                </div>
                <div className="flex flex-wrap gap-2">
                  {venue.features.map((feature, j) => (
                    <span key={j} className="text-xs px-3 py-1 bg-mise-gold/5 border border-mise-gold/10 text-mise-slate rounded-lg">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Brand Event Ticker */}
        <div className="mb-16 overflow-hidden">
          <div className="flex animate-marquee-reverse hover:[animation-play-state:paused]">
            {[...eventsData.eventTypes, ...eventsData.eventTypes, ...eventsData.eventTypes].map((type, i) => (
              <span
                key={i}
                className="flex-shrink-0 mx-3 px-5 py-2 text-sm text-mise-gold/60 border border-mise-gold/10 rounded-full whitespace-nowrap"
              >
                {type}
              </span>
            ))}
          </div>
        </div>

        {/* Booking Form Wizard */}
        <div className="max-w-2xl mx-auto">
          <div className="glass-card p-8 md:p-12 relative overflow-hidden">
            {/* Step Progress Bar */}
            {!formSubmitted && (
              <div className="absolute top-0 left-0 h-1 bg-mise-navy-mid w-full">
                <div 
                  className="h-full bg-gradient-to-r from-mise-gold to-mise-gold-light transition-all duration-500 ease-out" 
                  style={{ width: `${(step / totalSteps) * 100}%` }}
                />
              </div>
            )}

            <div className="text-center mb-8 mt-2">
              <Calendar className="w-8 h-8 text-mise-gold mx-auto mb-3" />
              <h3 className="text-2xl font-display font-bold text-mise-pearl">Book Your Event</h3>
              <p className="text-mise-slate text-sm mt-2">
                {formSubmitted 
                  ? "We've received your request." 
                  : `Step ${step} of ${totalSteps} — Let's craft the perfect activation.`}
              </p>
            </div>

            {formSubmitted ? (
              <div className="text-center py-10 animate-fade-in">
                <CheckCircle className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
                <h4 className="text-xl font-display font-semibold text-mise-pearl mb-2">Inquiry Submitted!</h4>
                <p className="text-mise-slate">
                  Our events team will be in touch within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 relative min-h-[280px]">
                {/* Step 1: Contact Info */}
                <div className={`transition-all duration-500 absolute w-full ${step === 1 ? 'opacity-100 translate-x-0 z-10' : 'opacity-0 -translate-x-10 pointer-events-none'}`}>
                  <div className="space-y-5">
                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="name" className="block text-mise-slate text-sm mb-2">Full Name *</label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required={step === 1}
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-mise-navy-mid border border-mise-gold/10 rounded-xl text-mise-pearl text-sm placeholder:text-mise-slate/50 focus:outline-none focus:border-mise-gold/50 focus:ring-1 focus:ring-mise-gold/20 transition-all"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-mise-slate text-sm mb-2">Email *</label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required={step === 1}
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-mise-navy-mid border border-mise-gold/10 rounded-xl text-mise-pearl text-sm placeholder:text-mise-slate/50 focus:outline-none focus:border-mise-gold/50 focus:ring-1 focus:ring-mise-gold/20 transition-all"
                          placeholder="you@company.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-mise-slate text-sm mb-2">Company / Brand</label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-mise-navy-mid border border-mise-gold/10 rounded-xl text-mise-pearl text-sm placeholder:text-mise-slate/50 focus:outline-none focus:border-mise-gold/50 focus:ring-1 focus:ring-mise-gold/20 transition-all"
                        placeholder="Company name"
                      />
                    </div>
                  </div>
                </div>

                {/* Step 2: Event Details */}
                <div className={`transition-all duration-500 absolute w-full ${step === 2 ? 'opacity-100 translate-x-0 z-10' : step < 2 ? 'opacity-0 translate-x-10 pointer-events-none' : 'opacity-0 -translate-x-10 pointer-events-none'}`}>
                  <div className="space-y-5">
                    <div>
                      <label htmlFor="eventType" className="block text-mise-slate text-sm mb-2">Event Type *</label>
                      <select
                        id="eventType"
                        name="eventType"
                        required={step === 2}
                        value={formData.eventType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-mise-navy-mid border border-mise-gold/10 rounded-xl text-mise-pearl text-sm focus:outline-none focus:border-mise-gold/50 focus:ring-1 focus:ring-mise-gold/20 transition-all appearance-none"
                      >
                        <option value="">Select type...</option>
                        {eventsData.eventTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="attendance" className="block text-mise-slate text-sm mb-2">Expected Attendance</label>
                      <input
                        id="attendance"
                        name="attendance"
                        type="text"
                        value={formData.attendance}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-mise-navy-mid border border-mise-gold/10 rounded-xl text-mise-pearl text-sm placeholder:text-mise-slate/50 focus:outline-none focus:border-mise-gold/50 focus:ring-1 focus:ring-mise-gold/20 transition-all"
                        placeholder="e.g. 500-1000"
                      />
                    </div>
                  </div>
                </div>

                {/* Step 3: Vision */}
                <div className={`transition-all duration-500 absolute w-full ${step === 3 ? 'opacity-100 translate-x-0 z-10' : 'opacity-0 translate-x-10 pointer-events-none'}`}>
                  <div>
                    <label htmlFor="message" className="block text-mise-slate text-sm mb-2">Tell Us About Your Vision</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-mise-navy-mid border border-mise-gold/10 rounded-xl text-mise-pearl text-sm placeholder:text-mise-slate/50 focus:outline-none focus:border-mise-gold/50 focus:ring-1 focus:ring-mise-gold/20 transition-all resize-none"
                      placeholder="Describe your event concept, preferred dates, and any special requirements..."
                    />
                  </div>
                </div>

                {/* Navigation Buttons */}
                <div className="pt-64 sm:pt-60 flex gap-3">
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="px-6 py-3 border border-mise-gold/30 text-mise-gold font-medium rounded-xl hover:bg-mise-gold/10 transition-colors"
                    >
                      Back
                    </button>
                  )}
                  <CTAButton type="submit" size="lg" className="flex-1 justify-center" icon={false}>
                    {step === totalSteps ? (
                      <>
                        <Send className="w-4 h-4 mr-2 inline-block" />
                        Submit Event Inquiry
                      </>
                    ) : (
                      'Continue'
                    )}
                  </CTAButton>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
