"use client";

import React, { useState, useEffect } from 'react';
import FadeIn from './FadeIn';
import { QrCode, CreditCard, History, Zap, ShieldCheck, Gem, ExternalLink, RefreshCw } from 'lucide-react';

interface Perk {
  id: number;
  partner: string;
  benefit: string;
  code?: string;
  image: string;
}

const PERKS: Perk[] = [
  {
    id: 1,
    partner: "The Mercer",
    benefit: "Preferred Rate & Upgrade",
    image: "https://picsum.photos/300/200?grayscale&random=50"
  },
  {
    id: 2,
    partner: "JSTOR",
    benefit: "Full Archive Access",
    image: "https://picsum.photos/300/200?grayscale&random=51"
  },
  {
    id: 3,
    partner: "Aesop",
    benefit: "Concierge Gifting Service",
    image: "https://picsum.photos/300/200?grayscale&random=52"
  }
];

const MemberPass: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
  const [rotationProgress, setRotationProgress] = useState(0);

  // Countdown timer logic
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 300));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Security rotation simulation (progress bar)
  useEffect(() => {
    const rotater = setInterval(() => {
      setRotationProgress((prev) => (prev < 100 ? prev + 1 : 0));
    }, 600); // Rotate every minute roughly
    return () => clearInterval(rotater);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="min-h-screen bg-sym-charcoal text-sym-cream pt-20 pb-20 md:flex md:items-center md:justify-center">
      
      {/* Mobile-first Container (constrained width on desktop to mimic app) */}
      <div className="w-full max-w-md mx-auto bg-sym-dark min-h-[calc(100vh-80px)] md:min-h-0 md:h-[800px] md:rounded-3xl md:border md:border-white/10 md:shadow-2xl relative overflow-hidden flex flex-col">
        
        {/* --- TOP SECTION: DIGITAL KEY --- */}
        <div className="relative flex-shrink-0 bg-sym-charcoal pt-8 pb-12 px-6 flex flex-col items-center justify-center z-10 border-b border-white/5">
           {/* Background Atmosphere */}
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-sym-gold/10 via-sym-dark to-sym-dark opacity-50"></div>
           
           <FadeIn className="relative z-10 w-full flex flex-col items-center">
              <div className="flex items-center gap-2 mb-6 opacity-60">
                 <ShieldCheck size={14} className="text-sym-gold" />
                 <span className="text-[10px] uppercase tracking-widest">Secure Access Token</span>
              </div>

              {/* QR Container */}
              <div className="relative group cursor-pointer">
                  {/* Breathing Glow */}
                  <div className="absolute inset-0 bg-sym-gold/20 blur-xl rounded-xl animate-pulse"></div>
                  
                  {/* The Code */}
                  <div className="relative bg-white p-4 rounded-xl shadow-2xl border-2 border-sym-gold/30">
                     {/* Generating a static QR-like pattern using CSS/SVG for the prototype */}
                     <svg viewBox="0 0 100 100" className="w-48 h-48 md:w-56 md:h-56 text-black fill-current">
                        <path d="M0,0 h30 v30 h-30 z M5,5 v20 h20 v-20 z M10,10 h10 v10 h-10 z" />
                        <path d="M70,0 h30 v30 h-30 z M75,5 v20 h20 v-20 z M80,10 h10 v10 h-10 z" />
                        <path d="M0,70 h30 v30 h-30 z M5,75 v20 h20 v-20 z M10,80 h10 v10 h-10 z" />
                        <rect x="35" y="0" width="5" height="5" />
                        <rect x="45" y="5" width="5" height="15" />
                        <rect x="55" y="0" width="10" height="5" />
                        <rect x="35" y="25" width="15" height="5" />
                        <rect x="55" y="25" width="5" height="15" />
                        <rect x="35" y="35" width="5" height="5" />
                        <rect x="45" y="45" width="20" height="5" />
                        <rect x="70" y="35" width="5" height="5" />
                        <rect x="80" y="45" width="5" height="10" />
                        <rect x="90" y="35" width="5" height="20" />
                        <rect x="35" y="55" width="5" height="5" />
                        <rect x="50" y="60" width="15" height="5" />
                        <rect x="70" y="60" width="5" height="10" />
                        <rect x="85" y="60" width="10" height="5" />
                        <rect x="40" y="70" width="5" height="15" />
                        <rect x="50" y="75" width="10" height="5" />
                        <rect x="75" y="75" width="15" height="15" />
                     </svg>
                     
                     {/* Scan Line Animation */}
                     <div className="absolute top-0 left-0 w-full h-1 bg-sym-gold/50 shadow-[0_0_10px_#c5a059] animate-[scan_2s_ease-in-out_infinite]"></div>
                  </div>
              </div>

              {/* Status & Timer */}
              <div className="mt-8 text-center w-full">
                 <h2 className="font-serif text-2xl text-white mb-1">The Library, NYC</h2>
                 <p className="text-xs text-white/40 uppercase tracking-widest mb-4">Entry Point Alpha</p>
                 
                 {/* Security Refresh Bar */}
                 <div className="flex flex-col items-center gap-2">
                    <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
                       <div 
                         className="h-full bg-sym-gold transition-all duration-100 ease-linear"
                         style={{ width: `${rotationProgress}%` }}
                       ></div>
                    </div>
                    <span className="text-[10px] font-mono text-sym-gold flex items-center gap-2">
                       <RefreshCw size={10} className="animate-spin" />
                       Valid for {formatTime(timeLeft)}
                    </span>
                 </div>
              </div>
           </FadeIn>
        </div>


        {/* --- BOTTOM SECTION: WALLET & PERKS --- */}
        <div className="flex-1 bg-sym-dark relative z-20 overflow-y-auto custom-scrollbar">
           {/* Visual Handle */}
           <div className="sticky top-0 bg-sym-dark pt-4 pb-2 z-30 flex justify-center border-b border-white/5 shadow-md">
              <div className="w-12 h-1 bg-white/10 rounded-full"></div>
           </div>

           <div className="p-6 md:p-8 space-y-10">
              
              {/* House Credit */}
              <FadeIn delay={100}>
                 <div className="text-center mb-8">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">House Credit</span>
                    <div className="font-serif text-4xl md:text-5xl text-sym-cream mt-2 mb-6">$1,250.00</div>
                    
                    <div className="grid grid-cols-3 gap-4">
                       <button className="flex flex-col items-center gap-2 group">
                          <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-sym-gold group-hover:text-sym-gold transition-all">
                             <CreditCard size={18} />
                          </div>
                          <span className="text-[10px] uppercase tracking-wider text-white/60">Top Up</span>
                       </button>
                       <button className="flex flex-col items-center gap-2 group">
                          <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-sym-gold group-hover:text-sym-gold transition-all">
                             <History size={18} />
                          </div>
                          <span className="text-[10px] uppercase tracking-wider text-white/60">History</span>
                       </button>
                       <button className="flex flex-col items-center gap-2 group">
                          <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-sym-gold group-hover:text-sym-gold transition-all">
                             <Zap size={18} />
                          </div>
                          <span className="text-[10px] uppercase tracking-wider text-white/60">Pay Bill</span>
                       </button>
                    </div>
                 </div>
              </FadeIn>

              {/* Perks Carousel */}
              <FadeIn delay={200}>
                 <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif text-lg text-sym-cream flex items-center gap-2">
                       <Gem size={16} className="text-sym-gold" /> Member Privileges
                    </h3>
                    <button className="text-[10px] uppercase tracking-widest text-white/40 hover:text-white">View All</button>
                 </div>
                 
                 <div className="flex gap-4 overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide snap-x">
                    {PERKS.map(perk => (
                       <div key={perk.id} className="flex-shrink-0 w-64 snap-center group relative aspect-[1.6/1] overflow-hidden rounded-lg border border-white/10">
                          <img src={perk.image} alt={perk.partner} className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 opacity-60 group-hover:opacity-100" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent p-4 flex flex-col justify-end">
                             <h4 className="font-serif text-xl text-white mb-1">{perk.partner}</h4>
                             <p className="text-xs text-white/70 font-light mb-2">{perk.benefit}</p>
                             <div className="text-[10px] uppercase tracking-widest text-sym-gold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                                Access Benefit <ExternalLink size={10} />
                             </div>
                          </div>
                       </div>
                    ))}
                 </div>
              </FadeIn>

              {/* Footer Note */}
              <div className="text-center pt-6 border-t border-white/5">
                 <p className="text-[10px] text-white/20 uppercase tracking-widest">
                    Member ID: #8892-ALPHA-X
                 </p>
              </div>

           </div>
        </div>

      </div>

      <style>{`
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default MemberPass;
