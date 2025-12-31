"use client";

import React, { useState } from 'react';
import FadeIn from './FadeIn';
import { Clock, Calendar as CalendarIcon, X, ChevronRight, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

interface Expert {
  id: number;
  name: string;
  title: string;
  image: string;
  isAccepting: boolean;
  focus: string[];
  style: string;
}

const EXPERTS: Expert[] = [
  {
    id: 1,
    name: "Dr. Aris Thorne",
    title: "Supply Chain Architect",
    image: "https://picsum.photos/400/500?grayscale&random=30",
    isAccepting: true,
    focus: ["Logistics", "Systems Theory"],
    style: "Socratic & Direct"
  },
  {
    id: 2,
    name: "Lydia Vane",
    title: "Venture Capitalist",
    image: "https://picsum.photos/400/500?grayscale&random=31",
    isAccepting: true,
    focus: ["Fundraising", "Game Theory"],
    style: "Strategic & Intense"
  },
  {
    id: 3,
    name: "Marcus Aurelius II",
    title: "Modern Stoic",
    image: "https://picsum.photos/400/500?grayscale&random=32",
    isAccepting: false,
    focus: ["Resilience", "Leadership"],
    style: "Calm & Reflective"
  },
  {
    id: 4,
    name: "Sarah Jenkins",
    title: "Ethicist",
    image: "https://picsum.photos/400/500?grayscale&random=33",
    isAccepting: true,
    focus: ["AI Safety", "Moral Phil."],
    style: "Discursive & Deep"
  }
];

const DATES = [
  { day: "Mon", date: "14" },
  { day: "Tue", date: "15" },
  { day: "Wed", date: "16" },
  { day: "Thu", date: "17" },
  { day: "Fri", date: "18" },
];

const SLOTS = ["09:00", "09:15", "09:30", "10:00", "10:15", "11:00", "14:00", "14:15"];

const MentorshipExchange: React.FC = () => {
  const [selectedExpert, setSelectedExpert] = useState<Expert | null>(null);
  const [bookingStep, setBookingStep] = useState<'slot' | 'pitch' | 'success'>('slot');
  const [selectedDate, setSelectedDate] = useState<string>(DATES[0].date);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [pitch, setPitch] = useState("");
  const [topic, setTopic] = useState("");

  const handleBook = (expert: Expert) => {
    if (!expert.isAccepting) return;
    setSelectedExpert(expert);
    setBookingStep('slot');
    setSelectedTime(null);
    setPitch("");
  };

  const closeDrawer = () => {
    setSelectedExpert(null);
  };

  const submitPitch = () => {
    setBookingStep('success');
    // Reset after delay or manual close
  };

  return (
    <div className="min-h-screen bg-sym-dark text-sym-cream pt-24 pb-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="mb-16 text-center">
            <FadeIn>
                <span className="text-sym-gold uppercase tracking-[0.2em] text-xs font-bold block mb-4">The Exchange</span>
                <h1 className="font-serif text-4xl md:text-5xl mb-4">Mastery Transfer</h1>
                <p className="font-light text-white/60 max-w-lg mx-auto">
                    15-minute high-intensity sessions. <br/>
                    <span className="text-sym-gold italic">Earned, not bought.</span>
                </p>
            </FadeIn>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {EXPERTS.map((expert, idx) => (
                <FadeIn key={expert.id} delay={idx * 100}>
                    <div className="group relative bg-sym-charcoal border border-white/10 hover:border-sym-gold transition-all duration-300 flex flex-col h-full">
                        {/* Trading Card Image Area */}
                        <div className="relative aspect-[3/4] p-3 border-b border-white/5">
                            <div className="w-full h-full relative overflow-hidden border border-white/5">
                                <img 
                                    src={expert.image} 
                                    alt={expert.name} 
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                />
                                {/* Status Indicator */}
                                <div className={`absolute top-2 right-2 px-2 py-1 text-[10px] uppercase tracking-widest font-bold backdrop-blur-md border flex items-center gap-1 ${expert.isAccepting ? 'bg-green-900/40 border-green-500/50 text-green-400' : 'bg-red-900/40 border-red-500/50 text-red-400'}`}>
                                    <div className={`w-1.5 h-1.5 rounded-full ${expert.isAccepting ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`}></div>
                                    {expert.isAccepting ? 'Accepting' : 'Full'}
                                </div>
                            </div>
                        </div>

                        {/* Details */}
                        <div className="p-5 flex-grow flex flex-col">
                            <h3 className="font-serif text-xl text-sym-cream mb-1">{expert.name}</h3>
                            <p className="text-xs text-white/40 uppercase tracking-wider mb-4">{expert.title}</p>
                            
                            <div className="flex flex-wrap gap-2 mb-6">
                                {expert.focus.map(tag => (
                                    <span key={tag} className="text-[10px] uppercase tracking-wider px-2 py-1 border border-white/10 text-white/60">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                                <span className="text-[10px] uppercase text-white/40 flex items-center gap-1">
                                    <ShieldCheck size={12} /> {expert.style}
                                </span>
                            </div>
                        </div>

                        {/* Action Button */}
                        <button 
                            onClick={() => handleBook(expert)}
                            disabled={!expert.isAccepting}
                            className={`w-full py-4 text-xs uppercase tracking-widest font-bold transition-all
                                ${expert.isAccepting 
                                    ? 'bg-sym-gold text-sym-dark hover:bg-white hover:text-sym-dark' 
                                    : 'bg-white/5 text-white/20 cursor-not-allowed'}
                            `}
                        >
                            {expert.isAccepting ? 'Request Session' : 'Unavailable'}
                        </button>
                    </div>
                </FadeIn>
            ))}
        </div>
      </div>

      {/* Booking Drawer / Modal */}
      {selectedExpert && (
        <div className="fixed inset-0 z-[60] flex justify-end">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" onClick={closeDrawer}></div>
            
            <div className="relative w-full max-w-md bg-sym-charcoal border-l border-sym-gold/20 h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
                
                {/* Drawer Header */}
                <div className="p-8 border-b border-white/10 flex justify-between items-start bg-sym-charcoal z-10">
                    <div>
                        <span className="text-sym-gold text-[10px] uppercase tracking-widest font-bold block mb-1">Requesting Time With</span>
                        <h2 className="font-serif text-2xl text-sym-cream">{selectedExpert.name}</h2>
                    </div>
                    <button onClick={closeDrawer} className="text-white/40 hover:text-white transition-colors">
                        <X size={24} />
                    </button>
                </div>

                {/* Content Area */}
                <div className="flex-grow overflow-y-auto p-8 custom-scrollbar">
                    
                    {bookingStep === 'slot' && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
                            <div>
                                <h3 className="text-xs uppercase tracking-widest text-white/50 mb-4 flex items-center gap-2">
                                    <CalendarIcon size={14} /> Select Date
                                </h3>
                                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                                    {DATES.map(d => (
                                        <button 
                                            key={d.date}
                                            onClick={() => setSelectedDate(d.date)}
                                            className={`flex-shrink-0 w-16 h-20 border flex flex-col items-center justify-center transition-all ${
                                                selectedDate === d.date 
                                                ? 'border-sym-gold bg-sym-gold/10 text-sym-gold' 
                                                : 'border-white/10 text-white/40 hover:border-white/30'
                                            }`}
                                        >
                                            <span className="text-xs uppercase font-bold">{d.day}</span>
                                            <span className="text-2xl font-serif">{d.date}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xs uppercase tracking-widest text-white/50 mb-4 flex items-center gap-2">
                                    <Clock size={14} /> Available Slots (EST)
                                </h3>
                                <div className="grid grid-cols-3 gap-3">
                                    {SLOTS.map(time => (
                                        <button
                                            key={time}
                                            onClick={() => setSelectedTime(time)}
                                            className={`py-3 text-sm border transition-all ${
                                                selectedTime === time
                                                ? 'bg-sym-cream text-sym-dark border-sym-cream font-bold'
                                                : 'border-white/10 text-sym-cream hover:border-sym-gold/50'
                                            }`}
                                        >
                                            {time}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-8 border-t border-white/10">
                                <button 
                                    disabled={!selectedTime}
                                    onClick={() => setBookingStep('pitch')}
                                    className="w-full bg-sym-gold text-sym-dark py-4 text-xs uppercase tracking-widest font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors flex justify-center items-center gap-2"
                                >
                                    Next: The Pitch <ChevronRight size={14} />
                                </button>
                            </div>
                        </div>
                    )}

                    {bookingStep === 'pitch' && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
                             <div className="bg-sym-gold/10 border border-sym-gold/20 p-4 text-sm text-sym-gold/80 mb-6">
                                <p className="flex items-start gap-2">
                                    <Zap size={16} className="mt-0.5 flex-shrink-0" />
                                    <span>
                                        <strong>High Demand:</strong> This slot is not guaranteed. Make your case compelling. Why do you need this specific expertise now?
                                    </span>
                                </p>
                             </div>

                             <div className="group">
                                <label className="block text-xs uppercase tracking-widest text-sym-dark/50 mb-4 text-white/60">Topic of Discussion</label>
                                <select 
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                    className="w-full bg-black/20 border border-white/10 text-sym-cream p-4 focus:border-sym-gold outline-none appearance-none"
                                >
                                    <option value="" disabled>Select a topic...</option>
                                    {selectedExpert.focus.map(f => (
                                        <option key={f} value={f}>{f}</option>
                                    ))}
                                    <option value="other">Other / Synthesis</option>
                                </select>
                             </div>

                             <div className="group">
                                <div className="flex justify-between mb-4">
                                    <label className="block text-xs uppercase tracking-widest text-white/60">The Pitch</label>
                                    <span className={`text-xs ${pitch.length > 200 ? 'text-red-400' : 'text-white/30'}`}>{pitch.length}/200</span>
                                </div>
                                <textarea 
                                    value={pitch}
                                    onChange={(e) => setPitch(e.target.value)}
                                    rows={6}
                                    placeholder="I am wrestling with..."
                                    className="w-full bg-black/20 border border-white/10 text-sym-cream p-4 focus:border-sym-gold outline-none resize-none font-serif text-lg"
                                />
                             </div>

                             <div className="flex gap-4 pt-4">
                                <button 
                                    onClick={() => setBookingStep('slot')}
                                    className="w-1/3 border border-white/10 text-white/60 py-4 text-xs uppercase tracking-widest hover:text-white hover:border-white transition-colors"
                                >
                                    Back
                                </button>
                                <button 
                                    disabled={!topic || !pitch || pitch.length > 200}
                                    onClick={submitPitch}
                                    className="flex-1 bg-sym-gold text-sym-dark py-4 text-xs uppercase tracking-widest font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
                                >
                                    Submit Request
                                </button>
                             </div>
                        </div>
                    )}

                    {bookingStep === 'success' && (
                        <div className="h-full flex flex-col items-center justify-center text-center animate-in zoom-in duration-300">
                             <div className="w-20 h-20 bg-green-900/20 text-green-500 rounded-full flex items-center justify-center mb-6 border border-green-500/20">
                                <CheckCircle2 size={40} />
                             </div>
                             <h3 className="font-serif text-3xl mb-4 text-sym-cream">Request Sent</h3>
                             <p className="text-white/60 mb-8 max-w-xs">
                                Dr. Thorne will review your pitch. If accepted, you will receive a calendar invite within 24 hours.
                             </p>
                             <button 
                                onClick={closeDrawer}
                                className="border-b border-sym-gold text-sym-gold pb-1 text-xs uppercase tracking-widest hover:text-white hover:border-white transition-colors"
                             >
                                Return to Exchange
                             </button>
                        </div>
                    )}

                </div>
            </div>
        </div>
      )}

    </div>
  );
};

export default MentorshipExchange;
