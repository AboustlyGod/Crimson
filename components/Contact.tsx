"use client";

import React, { useState } from 'react';
import FadeIn from './FadeIn';
import { Mail, MapPin, Phone, Send, Check } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    setTimeout(() => {
      setFormState('success');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-sym-dark text-sym-cream pt-32 pb-20">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">

        <FadeIn>
          <div className="text-center mb-20">
            <span className="text-sym-gold uppercase tracking-[0.2em] text-xs font-bold block mb-4">The Concierge</span>
            <h1 className="font-serif text-4xl md:text-6xl mb-6">Direct Correspondence</h1>
            <p className="font-light text-white/60 max-w-xl mx-auto text-lg">
              For membership inquiries, press relations, or private event coordination.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">

          {/* Contact Details */}
          <FadeIn delay={200}>
            <div className="space-y-12">
              <div>
                <h3 className="font-serif text-2xl text-sym-cream mb-6 border-b border-white/10 pb-4">Headquarters</h3>
                <div className="flex items-start gap-4 text-white/70">
                  <MapPin className="text-sym-gold mt-1 shrink-0" />
                  <div>
                    <p className="font-serif text-xl text-white mb-2">Crimson House</p>
                    <p className="leading-relaxed">
                      142 West 22nd Street<br />
                      New York, NY 10011<br />
                      United States
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-2xl text-sym-cream mb-6 border-b border-white/10 pb-4">Departments</h3>
                <div className="space-y-6">
                  <div className="group">
                    <div className="text-xs uppercase tracking-widest text-sym-gold mb-1">Membership Committee</div>
                    <a href="mailto:membership@symposium.com" className="font-serif text-xl hover:text-sym-gold transition-colors flex items-center gap-2">
                      membership@symposium.com
                    </a>
                  </div>
                  <div className="group">
                    <div className="text-xs uppercase tracking-widest text-sym-gold mb-1">Press & Media</div>
                    <a href="mailto:press@symposium.com" className="font-serif text-xl hover:text-sym-gold transition-colors flex items-center gap-2">
                      press@symposium.com
                    </a>
                  </div>
                  <div className="group">
                    <div className="text-xs uppercase tracking-widest text-sym-gold mb-1">Private Events</div>
                    <a href="mailto:events@symposium.com" className="font-serif text-xl hover:text-sym-gold transition-colors flex items-center gap-2">
                      events@symposium.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Contact Form */}
          <FadeIn delay={400}>
            <div className="bg-sym-charcoal p-8 md:p-12 border border-white/5 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-sym-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

              <h3 className="font-serif text-2xl text-sym-cream mb-8">Secure Transmission</h3>

              {formState === 'success' ? (
                <div className="h-64 flex flex-col items-center justify-center text-center animate-in fade-in duration-500">
                  <div className="w-16 h-16 bg-green-900/20 text-green-400 rounded-full flex items-center justify-center mb-6 border border-green-500/20">
                    <Check size={32} />
                  </div>
                  <h4 className="font-serif text-2xl mb-2">Message Received</h4>
                  <p className="text-white/60">The Concierge will respond within 24 hours.</p>
                  <button
                    onClick={() => setFormState('idle')}
                    className="mt-8 text-xs uppercase tracking-widest text-sym-gold hover:text-white transition-colors"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                  <div className="group">
                    <label className="block text-xs uppercase tracking-widest text-white/40 mb-2 group-focus-within:text-sym-gold transition-colors">Full Name</label>
                    <input
                      type="text"
                      required
                      className="w-full bg-white/5 border-b border-white/10 py-3 text-lg font-serif text-sym-cream placeholder:text-white/20 focus:outline-none focus:border-sym-gold transition-all"
                      placeholder="e.g. Jonathan Harker"
                    />
                  </div>

                  <div className="group">
                    <label className="block text-xs uppercase tracking-widest text-white/40 mb-2 group-focus-within:text-sym-gold transition-colors">Subject</label>
                    <select className="w-full bg-white/5 border-b border-white/10 py-3 text-lg font-serif text-sym-cream focus:outline-none focus:border-sym-gold transition-all">
                      <option className="bg-sym-charcoal">Membership Inquiry</option>
                      <option className="bg-sym-charcoal">Event Partnership</option>
                      <option className="bg-sym-charcoal">Technical Support</option>
                      <option className="bg-sym-charcoal">Other</option>
                    </select>
                  </div>

                  <div className="group">
                    <label className="block text-xs uppercase tracking-widest text-white/40 mb-2 group-focus-within:text-sym-gold transition-colors">Message</label>
                    <textarea
                      required
                      rows={4}
                      className="w-full bg-white/5 border-b border-white/10 py-3 text-lg font-serif text-sym-cream placeholder:text-white/20 focus:outline-none focus:border-sym-gold transition-all resize-none"
                      placeholder="How may we assist you?"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formState === 'submitting'}
                    className="w-full bg-sym-gold text-sym-dark py-4 text-xs uppercase tracking-widest font-bold hover:bg-white transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {formState === 'submitting' ? 'Transmitting...' : 'Send Message'}
                    {!formState && <Send size={16} />}
                  </button>
                </form>
              )}
            </div>
          </FadeIn>

        </div>
      </div>
    </div>
  );
};

export default Contact;
