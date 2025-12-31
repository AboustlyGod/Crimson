"use client";

import React, { useState } from 'react';
import FadeIn from './FadeIn';
import { Check, X, HelpCircle, Users, DollarSign, Activity, TrendingUp, MapPin, ShieldAlert, MoreHorizontal, Eye } from 'lucide-react';

// Mock Data Types
interface Applicant {
  id: number;
  name: string;
  role: string;
  opinion: string;
  reference?: string;
  score: number; // Automated pre-score
}

interface Venue {
  id: number;
  city: string;
  name: string;
  current: number;
  capacity: number;
  trend: 'up' | 'down' | 'stable';
}

interface TopMember {
  id: number;
  name: string;
  contributionScore: number; // 0-100 based on activity
  lastActive: string;
}

// Mock Data
const MOCK_APPLICANTS: Applicant[] = [
  { id: 1, name: "Jonas K.", role: "Founder, NeuraLink Competitor", opinion: "Consciousness is a latency artifact.", reference: "Dr. Rostova", score: 94 },
  { id: 2, name: "Amara L.", role: "Sovereign Wealth Analyst", opinion: "Fiat currency will survive only as a collectible.", score: 88 },
  { id: 3, name: "Davide B.", role: "Architect", opinion: "Brutalism is the only honest architecture.", score: 72 },
  { id: 4, name: "Sarah W.", role: "Unknown", opinion: "I just want to network.", score: 12 },
];

const MOCK_VENUES: Venue[] = [
  { id: 1, city: "New York", name: "The Library", current: 84, capacity: 120, trend: 'up' },
  { id: 2, city: "London", name: "The Parlour", current: 42, capacity: 60, trend: 'stable' },
  { id: 3, city: "Tokyo", name: "Kitsune Lounge", current: 15, capacity: 40, trend: 'down' },
];

const TOP_MEMBERS: TopMember[] = [
  { id: 1, name: "Julian Vance", contributionScore: 98, lastActive: "2m ago" },
  { id: 2, name: "Dr. Rostova", contributionScore: 95, lastActive: "12m ago" },
  { id: 3, name: "Marcus Chen", contributionScore: 89, lastActive: "1h ago" },
  { id: 4, name: "Lydia Vane", contributionScore: 87, lastActive: "4h ago" },
];

const Grandmaster: React.FC = () => {
  const [applicants, setApplicants] = useState<Applicant[]>(MOCK_APPLICANTS);
  const [processedCount, setProcessedCount] = useState(0);

  const handleAction = (id: number, action: 'accept' | 'reject' | 'interview') => {
    // In a real app, this would make an API call
    setApplicants(prev => prev.filter(a => a.id !== id));
    setProcessedCount(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-black text-sym-cream pt-24 pb-20 font-sans">
      <div className="container mx-auto px-6 md:px-8 max-w-7xl">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-2 text-red-500 mb-2">
               <ShieldAlert size={14} className="animate-pulse" />
               <span className="text-[10px] uppercase tracking-widest font-bold">Restricted Access • Level 5</span>
            </div>
            <h1 className="font-serif text-4xl text-white">Grandmaster Console</h1>
          </div>
          <div className="text-right hidden md:block">
             <div className="text-2xl font-mono text-sym-gold">14:02:59 UTC</div>
             <div className="text-xs text-white/40 uppercase tracking-widest">System Optimal</div>
          </div>
        </div>

        {/* Top Level Metrics (House Ledger) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
           <FadeIn delay={0}>
              <div className="bg-sym-charcoal/50 border border-white/5 p-6 rounded-sm">
                 <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">House Credit (Circulation)</span>
                    <DollarSign size={16} className="text-sym-gold" />
                 </div>
                 <div className="text-3xl font-serif text-white mb-1">$4.2M</div>
                 <div className="text-xs text-green-400 flex items-center gap-1">
                    <TrendingUp size={10} /> +12% MoM
                 </div>
              </div>
           </FadeIn>
           
           <FadeIn delay={100}>
              <div className="bg-sym-charcoal/50 border border-white/5 p-6 rounded-sm">
                 <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Monthly Revenue (MRR)</span>
                    <Activity size={16} className="text-sym-gold" />
                 </div>
                 <div className="text-3xl font-serif text-white mb-1">$850k</div>
                 <div className="text-xs text-white/40">From Membership Fees</div>
              </div>
           </FadeIn>

           <FadeIn delay={200}>
              <div className="bg-sym-charcoal/50 border border-white/5 p-6 rounded-sm">
                 <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Active Members</span>
                    <Users size={16} className="text-sym-gold" />
                 </div>
                 <div className="text-3xl font-serif text-white mb-1">1,248</div>
                 <div className="text-xs text-sym-gold">32 Pending Approval</div>
              </div>
           </FadeIn>

           <FadeIn delay={300}>
              <div className="bg-sym-charcoal/50 border border-white/5 p-6 rounded-sm">
                 <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Network Health</span>
                    <Activity size={16} className="text-sym-gold" />
                 </div>
                 <div className="text-3xl font-serif text-green-400 mb-1">98.4</div>
                 <div className="text-xs text-white/40">Engagement Index</div>
              </div>
           </FadeIn>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           
           {/* COLUMN 1: VETTING QUEUE (Wide) */}
           <div className="lg:col-span-2 space-y-8">
              <FadeIn delay={400}>
                 <div className="bg-sym-charcoal border border-white/5 rounded-sm overflow-hidden">
                    <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
                       <h3 className="font-serif text-xl flex items-center gap-2">
                          <Users size={18} className="text-sym-gold" /> Vetting Queue
                       </h3>
                       <span className="text-xs uppercase tracking-widest text-white/40">{applicants.length} Pending</span>
                    </div>
                    
                    {applicants.length === 0 ? (
                       <div className="p-12 text-center text-white/30 italic">
                          All applications processed. Queue empty.
                       </div>
                    ) : (
                       <div className="divide-y divide-white/5">
                          {applicants.map((app) => (
                             <div key={app.id} className="p-6 hover:bg-white/5 transition-colors group">
                                <div className="flex justify-between items-start mb-4">
                                   <div>
                                      <h4 className="font-serif text-xl text-sym-cream">{app.name}</h4>
                                      <p className="text-xs text-sym-gold uppercase tracking-widest">{app.role}</p>
                                   </div>
                                   <div className={`text-xl font-bold font-mono ${app.score > 80 ? 'text-green-500' : app.score > 50 ? 'text-yellow-500' : 'text-red-500'}`}>
                                      {app.score}
                                   </div>
                                </div>
                                
                                <div className="bg-black/40 p-4 border-l-2 border-white/10 mb-4">
                                   <p className="text-sm text-white/70 italic">"{app.opinion}"</p>
                                </div>
                                
                                {app.reference && (
                                   <div className="text-xs text-white/40 mb-6 flex items-center gap-1">
                                      <Check size={12} className="text-sym-gold" /> Endorsed by {app.reference}
                                   </div>
                                )}

                                <div className="flex gap-3">
                                   <button 
                                      onClick={() => handleAction(app.id, 'accept')}
                                      className="flex-1 bg-green-900/20 text-green-400 border border-green-900/50 py-2 text-xs uppercase tracking-widest hover:bg-green-500 hover:text-black transition-colors"
                                   >
                                      Accept
                                   </button>
                                   <button 
                                      onClick={() => handleAction(app.id, 'interview')}
                                      className="flex-1 bg-yellow-900/20 text-yellow-400 border border-yellow-900/50 py-2 text-xs uppercase tracking-widest hover:bg-yellow-500 hover:text-black transition-colors"
                                   >
                                      Interview
                                   </button>
                                   <button 
                                      onClick={() => handleAction(app.id, 'reject')}
                                      className="flex-1 bg-red-900/20 text-red-400 border border-red-900/50 py-2 text-xs uppercase tracking-widest hover:bg-red-500 hover:text-black transition-colors"
                                   >
                                      Reject
                                   </button>
                                </div>
                             </div>
                          ))}
                       </div>
                    )}
                 </div>
              </FadeIn>
           </div>

           {/* COLUMN 2: ANALYTICS */}
           <div className="space-y-8">
              
              {/* Venue Capacity */}
              <FadeIn delay={500}>
                 <div className="bg-sym-charcoal border border-white/5 rounded-sm p-6">
                    <h3 className="font-serif text-xl mb-6 flex items-center gap-2">
                       <MapPin size={18} className="text-sym-gold" /> Live Occupancy
                    </h3>
                    <div className="space-y-6">
                       {MOCK_VENUES.map(venue => {
                          const percentage = (venue.current / venue.capacity) * 100;
                          return (
                             <div key={venue.id}>
                                <div className="flex justify-between text-sm mb-2">
                                   <span className="text-sym-cream font-medium">{venue.name}</span>
                                   <span className="text-white/40">{venue.city}</span>
                                </div>
                                <div className="h-2 bg-black rounded-full overflow-hidden mb-2">
                                   <div 
                                      className={`h-full transition-all duration-1000 ${percentage > 90 ? 'bg-red-500' : 'bg-sym-gold'}`} 
                                      style={{ width: `${percentage}%` }}
                                   ></div>
                                </div>
                                <div className="flex justify-between text-xs">
                                   <span className={percentage > 90 ? 'text-red-400' : 'text-sym-gold'}>
                                      {venue.current} / {venue.capacity} Guests
                                   </span>
                                   <span className="text-white/30 uppercase">{venue.trend === 'up' ? 'Filling Fast' : 'Stable'}</span>
                                </div>
                             </div>
                          );
                       })}
                    </div>
                 </div>
              </FadeIn>

              {/* Member Health / Leaderboard */}
              <FadeIn delay={600}>
                 <div className="bg-sym-charcoal border border-white/5 rounded-sm p-6">
                    <h3 className="font-serif text-xl mb-6 flex items-center gap-2">
                       <Activity size={18} className="text-sym-gold" /> Top Contributors
                    </h3>
                    <div className="space-y-4">
                       {TOP_MEMBERS.map((member, i) => (
                          <div key={member.id} className="flex items-center gap-4 p-3 border border-white/5 bg-white/[0.02]">
                             <div className="font-mono text-sym-gold/50 text-sm">0{i+1}</div>
                             <div className="flex-grow">
                                <div className="text-sm font-bold text-sym-cream">{member.name}</div>
                                <div className="text-[10px] text-white/30 uppercase tracking-widest">Active {member.lastActive}</div>
                             </div>
                             <div className="text-right">
                                <div className="text-sm font-bold text-green-400">{member.contributionScore}</div>
                                <div className="text-[8px] text-white/20 uppercase">Score</div>
                             </div>
                          </div>
                       ))}
                    </div>
                    <button className="w-full mt-6 py-3 border border-white/10 text-xs uppercase tracking-widest text-white/40 hover:text-white hover:border-white transition-colors">
                       View Full Ledger
                    </button>
                 </div>
              </FadeIn>

           </div>

        </div>
      </div>
    </div>
  );
};

export default Grandmaster;
