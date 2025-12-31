"use client";

import React, { useState } from 'react';
import FadeIn from './FadeIn';
import { Calendar, Clock, MapPin, ArrowRight, X, Check, Lock, Hourglass, Ticket } from 'lucide-react';

interface Event {
  id: number;
  title: string;
  date: { day: string; month: string; time: string };
  location: string;
  description: string;
  status: 'Open' | 'Waitlist Only' | 'Members Only';
  featured?: boolean;
}

const EVENTS: Event[] = [
  {
    id: 1,
    title: "The Saturday Dialectic: AI & Ethics",
    date: { day: "12", month: "OCT", time: "19:00" },
    location: "The Library, Main Hall",
    description: "A rigorous debate on the alignment problem, moderated by Dr. Elena Rostova. Dress code: Black Tie Optional.",
    status: 'Open',
    featured: true
  },
  {
    id: 2,
    title: "Founders Dinner: Series B & Beyond",
    date: { day: "15", month: "OCT", time: "20:00" },
    location: "Private Dining Room",
    description: "Intimate gathering for founders scaling past $10M ARR. Chatham House Rule applies.",
    status: 'Waitlist Only'
  },
  {
    id: 3,
    title: "Art & Algorithm Showcase",
    date: { day: "20", month: "OCT", time: "18:30" },
    location: "The Gallery",
    description: "Private viewing of the new generative sculpture collection before public release.",
    status: 'Open'
  },
  {
    id: 4,
    title: "Tasting: 1920s Vintages",
    date: { day: "28", month: "OCT", time: "21:00" },
    location: "The Cellar",
    description: "An exploration of prohibited spirits from the Jazz Age.",
    status: 'Members Only'
  }
];

const getStatusConfig = (status: Event['status']) => {
  switch (status) {
    case 'Open':
      return {
        color: 'text-emerald-400',
        borderColor: 'border-emerald-400/30',
        bgColor: 'bg-emerald-400/10',
        stripeColor: 'bg-emerald-400',
        shadowColor: 'shadow-emerald-900/20',
        icon: <Ticket size={12} />,
        label: 'Open for Reservation',
        buttonText: 'Reserve Seat',
        buttonStyle: 'border-emerald-400/50 text-emerald-400 hover:bg-emerald-400 hover:text-sym-dark hover:shadow-[0_0_15px_rgba(52,211,153,0.4)]'
      };
    case 'Waitlist Only':
      return {
        color: 'text-amber-400',
        borderColor: 'border-amber-400/30',
        bgColor: 'bg-amber-400/10',
        stripeColor: 'bg-amber-400',
        shadowColor: 'shadow-amber-900/20',
        icon: <Hourglass size={12} />,
        label: 'Waitlist Active',
        buttonText: 'Join Waitlist',
        buttonStyle: 'border-amber-400/50 text-amber-400 hover:bg-amber-400 hover:text-sym-dark hover:shadow-[0_0_15px_rgba(251,191,36,0.4)]'
      };
    case 'Members Only':
      return {
        color: 'text-purple-400',
        borderColor: 'border-purple-400/30',
        bgColor: 'bg-purple-400/10',
        stripeColor: 'bg-purple-400',
        shadowColor: 'shadow-purple-900/20',
        icon: <Lock size={12} />,
        label: 'Private Access',
        buttonText: 'Unlock Details',
        buttonStyle: 'border-purple-400/30 text-purple-400/60 cursor-not-allowed hover:text-purple-400'
      };
    default:
      return {
        color: 'text-white',
        borderColor: 'border-white/20',
        bgColor: 'bg-white/10',
        stripeColor: 'bg-white',
        shadowColor: 'shadow-white/5',
        icon: <Calendar size={12} />,
        label: status,
        buttonText: 'Details',
        buttonStyle: 'border-white/20'
      };
  }
};

const EventsCalendar: React.FC = () => {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [isReserved, setIsReserved] = useState(false);

  const handleReserve = (event: Event) => {
    setSelectedEvent(event);
    setShowModal(true);
    setIsReserved(false);
  };

  const confirmReservation = () => {
    setIsReserved(true);
    setTimeout(() => {
      setShowModal(false);
      setSelectedEvent(null);
      setIsReserved(false);
    }, 2500);
  };

  const featuredEvent = EVENTS.find(e => e.featured);
  const upcomingEvents = EVENTS.filter(e => !e.featured);

  return (
    <div className="min-h-screen bg-sym-dark text-sym-cream pt-24 pb-20">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Page Header */}
        <div className="text-center mb-16">
          <FadeIn>
            <span className="text-sym-gold uppercase tracking-[0.2em] text-xs font-bold block mb-4">The Social Calendar</span>
            <h1 className="font-serif text-4xl md:text-6xl mb-4">Curated Gatherings</h1>
            <p className="font-light text-white/60 max-w-xl mx-auto">
              Exclusive events for the exchange of ideas and culture. Attendance is limited to ensure depth of conversation.
            </p>
          </FadeIn>
        </div>

        {/* Featured Event Hero */}
        {featuredEvent && (
          <FadeIn delay={200}>
            <div className="relative w-full h-[500px] mb-20 group overflow-hidden border border-white/5 rounded-xl shadow-2xl hover:shadow-sym-gold/5 transition-all duration-700">
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors z-10"></div>
              <img 
                src="https://picsum.photos/1200/600?grayscale&blur=1" 
                alt="Featured Event" 
                className="absolute inset-0 w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-105"
              />
              
              <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 md:p-12">
                <div className="max-w-3xl">
                  <div className="flex items-center gap-4 text-sym-gold mb-4 text-xs uppercase tracking-widest font-bold animate-in fade-in slide-in-from-bottom-2 duration-700 delay-300">
                    <span className="bg-sym-gold text-sym-dark px-2 py-1 rounded-sm">Featured</span>
                    <span>{featuredEvent.date.month} {featuredEvent.date.day}</span>
                  </div>
                  
                  <h2 className="font-serif text-4xl md:text-5xl text-white mb-6 leading-tight animate-in fade-in slide-in-from-bottom-2 duration-700 delay-500">
                    {featuredEvent.title}
                  </h2>
                  
                  <p className="font-light text-lg text-white/80 mb-8 max-w-xl animate-in fade-in slide-in-from-bottom-2 duration-700 delay-700">
                    {featuredEvent.description}
                  </p>
                  
                  <div className="flex items-center gap-6 animate-in fade-in slide-in-from-bottom-2 duration-700 delay-1000">
                    <button 
                      onClick={() => handleReserve(featuredEvent)}
                      className="bg-sym-gold text-sym-dark px-8 py-4 text-xs uppercase tracking-widest font-bold hover:bg-white transition-all duration-300 rounded-sm hover:scale-105"
                    >
                      Reserve Seat
                    </button>
                    <span className="text-xs font-mono text-emerald-400 bg-emerald-900/30 px-3 py-1 rounded-full border border-emerald-500/30 animate-pulse">
                      Limited Availability
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        )}

        {/* Upcoming List */}
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="flex items-center gap-4 mb-8">
            <h3 className="font-serif text-2xl">Upcoming</h3>
            <div className="h-px flex-grow bg-white/10"></div>
          </div>

          {upcomingEvents.map((event, index) => {
            const statusConfig = getStatusConfig(event.status);
            
            return (
              <FadeIn key={event.id} delay={300 + (index * 100)}>
                <div className={`relative flex flex-col md:flex-row items-start gap-6 md:gap-8 p-6 md:p-8 bg-sym-charcoal/50 border border-white/5 hover:border-white/20 transition-all duration-500 group rounded-lg overflow-hidden hover:-translate-y-1 hover:shadow-xl ${statusConfig.shadowColor}`}>
                  
                  {/* Status Stripe */}
                  <div className={`absolute top-0 left-0 w-1 h-full md:w-1 md:h-full ${statusConfig.stripeColor} opacity-70 group-hover:opacity-100 transition-opacity duration-300`}></div>

                  {/* Date Column */}
                  <div className="flex-shrink-0 flex md:flex-col items-center gap-3 md:gap-0 min-w-[80px] md:text-center pt-1">
                      <span className="text-3xl md:text-4xl font-serif text-sym-cream font-bold leading-none">{event.date.day}</span>
                      <span className="text-xs uppercase tracking-widest text-white/40">{event.date.month}</span>
                  </div>

                  {/* Details Column */}
                  <div className="flex-grow">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                       {/* Status Badge */}
                       <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-[10px] uppercase tracking-widest font-bold border transition-colors duration-300 ${statusConfig.bgColor} ${statusConfig.color} ${statusConfig.borderColor} shadow-[0_0_10px_rgba(0,0,0,0)] group-hover:shadow-current`}>
                          {statusConfig.icon}
                          {statusConfig.label}
                       </span>
                       
                       {/* Metadata - Desktop */}
                       <div className="items-center gap-3 text-xs text-white/40 uppercase tracking-wider hidden sm:flex">
                          <span className="w-1 h-1 bg-white/20 rounded-full"></span>
                          <span className="flex items-center gap-1"><Clock size={12} /> {event.date.time}</span>
                          <span className="flex items-center gap-1"><MapPin size={12} /> {event.location}</span>
                       </div>
                    </div>

                    <h4 className="font-serif text-xl md:text-2xl text-sym-cream mb-3 group-hover:text-sym-gold transition-colors duration-300 leading-tight">
                      {event.title}
                    </h4>
                    
                    {/* Metadata - Mobile */}
                    <div className="flex flex-wrap items-center gap-3 text-xs text-white/40 uppercase tracking-wider sm:hidden mb-4">
                       <span className="flex items-center gap-1"><Clock size={12} /> {event.date.time}</span>
                       <span className="flex items-center gap-1"><MapPin size={12} /> {event.location}</span>
                    </div>

                    <p className="font-light text-sm text-white/60 max-w-2xl leading-relaxed">
                      {event.description}
                    </p>
                  </div>

                  {/* Action Column */}
                  <div className="flex-shrink-0 w-full md:w-auto mt-6 md:mt-0 self-center">
                     <button 
                        onClick={() => event.status !== 'Members Only' && handleReserve(event)}
                        disabled={event.status === 'Members Only'}
                        className={`w-full md:w-auto px-6 py-3 text-xs uppercase tracking-widest font-bold border rounded-sm transition-all duration-300 flex items-center justify-center gap-2 transform active:scale-95 ${statusConfig.buttonStyle}`}
                     >
                        {statusConfig.buttonText}
                        {event.status === 'Open' && <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />}
                     </button>
                  </div>

                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>

      {/* Reservation Modal */}
      {showModal && selectedEvent && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-4 animate-in fade-in duration-300">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" onClick={() => setShowModal(false)}></div>
          
          {/* Content Card */}
          <div className="relative bg-sym-cream text-sym-dark p-8 md:p-12 max-w-md w-full shadow-2xl rounded-sm transform transition-all animate-in zoom-in-95 slide-in-from-bottom-4 duration-500 ease-out border border-white/10">
            <div className="min-h-[300px] flex flex-col justify-center">
                {!isReserved ? (
                  <div key="form" className="animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-forwards">
                    <button 
                      onClick={() => setShowModal(false)}
                      className="absolute top-4 right-4 text-sym-dark/40 hover:text-sym-dark transition-colors hover:rotate-90 duration-300"
                    >
                      <X size={24} />
                    </button>
                    
                    <div className="flex items-center gap-2 mb-4 text-sym-gold">
                       {selectedEvent.status === 'Waitlist Only' ? <Hourglass size={20} className="animate-pulse" /> : <Ticket size={20} />}
                       <span className="text-xs uppercase tracking-widest font-bold">
                          {selectedEvent.status === 'Waitlist Only' ? 'Waitlist Request' : 'Seat Reservation'}
                       </span>
                    </div>
                    
                    <h3 className="font-serif text-3xl mb-2 leading-tight">Confirm {selectedEvent.status === 'Waitlist Only' ? 'Request' : 'Spot'}</h3>
                    <p className="text-sym-charcoal/60 mb-8 font-light leading-relaxed">
                      {selectedEvent.status === 'Waitlist Only' 
                        ? "Demand is high. We will notify you via the Concierge if a position opens." 
                        : "You are reserving a priority seat for this discourse."}
                    </p>
                    
                    <div className="bg-sym-dark/5 p-6 mb-8 border-l-2 border-sym-gold">
                      <h4 className="font-bold text-lg mb-2 font-serif">{selectedEvent.title}</h4>
                      <div className="flex flex-col gap-1 text-sm text-sym-charcoal/70">
                         <span className="flex items-center gap-2"><Calendar size={14} /> {selectedEvent.date.month} {selectedEvent.date.day}</span>
                         <span className="flex items-center gap-2"><Clock size={14} /> {selectedEvent.date.time}</span>
                         <span className="flex items-center gap-2"><MapPin size={14} /> {selectedEvent.location}</span>
                      </div>
                    </div>
                    
                    <div className="flex gap-4">
                      <button 
                        onClick={() => setShowModal(false)}
                        className="flex-1 py-4 text-xs uppercase tracking-widest border border-sym-dark/20 hover:border-sym-dark transition-colors rounded-sm hover:bg-sym-dark/5"
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={confirmReservation}
                        className="flex-1 py-4 text-xs uppercase tracking-widest bg-sym-dark text-sym-cream hover:bg-sym-gold hover:text-sym-dark transition-all duration-300 font-bold rounded-sm shadow-lg hover:shadow-xl"
                      >
                        Confirm
                      </button>
                    </div>
                  </div>
                ) : (
                  <div key="success" className="text-center py-4 animate-in zoom-in duration-500 fill-mode-forwards">
                    <div className="w-20 h-20 bg-green-900/10 text-green-900 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-900/20 shadow-[0_0_20px_rgba(20,83,45,0.2)] animate-in zoom-in duration-500 delay-100">
                      <Check size={40} className="animate-in fade-in duration-700 delay-300" />
                    </div>
                    <h3 className="font-serif text-3xl mb-2 animate-in fade-in slide-in-from-bottom-2 duration-500 delay-200">
                      {selectedEvent.status === 'Waitlist Only' ? 'Added to Waitlist' : 'Seat Reserved'}
                    </h3>
                    <p className="text-sym-charcoal/60 animate-in fade-in slide-in-from-bottom-2 duration-500 delay-300">
                      A confirmation has been sent to your secure inbox.
                    </p>
                  </div>
                )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default EventsCalendar;
