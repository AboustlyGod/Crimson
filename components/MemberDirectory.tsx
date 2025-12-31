"use client";

import React, { useState, useMemo } from 'react';
import FadeIn from './FadeIn';
import { Search, MapPin, Briefcase, Award, SlidersHorizontal, X } from 'lucide-react';

interface Member {
  id: number;
  name: string;
  title: string;
  image: string;
  role: 'Mentor' | 'Fellow';
  industry: 'Tech' | 'Philosophy' | 'Art' | 'Finance' | 'Science';
  location: string;
  superpower: string;
}

const MEMBERS: Member[] = [
  {
    id: 1,
    name: "Julian Vance",
    title: "Chief Architect",
    image: "https://picsum.photos/400/400?grayscale&random=20",
    role: "Mentor",
    industry: "Art",
    location: "New York",
    superpower: "Designing spaces that enforce deep work."
  },
  {
    id: 2,
    name: "Elena Rostova",
    title: "AI Research Lead",
    image: "https://picsum.photos/400/400?grayscale&random=21",
    role: "Fellow",
    industry: "Tech",
    location: "San Francisco",
    superpower: "Bridging neural networks with epistemology."
  },
  {
    id: 3,
    name: "Marcus Chen",
    title: "Quantitative Strategist",
    image: "https://picsum.photos/400/400?grayscale&random=22",
    role: "Fellow",
    industry: "Finance",
    location: "London",
    superpower: "Predicting market crashes using chaos theory."
  },
  {
    id: 4,
    name: "Dr. Isabella Ricci",
    title: "Curator, Galleria Nazionale",
    image: "https://picsum.photos/400/400?grayscale&random=23",
    role: "Mentor",
    industry: "Art",
    location: "Rome",
    superpower: "Uncovering forgotten Renaissance masters."
  },
  {
    id: 5,
    name: "David Okafor",
    title: "Clean Energy Founder",
    image: "https://picsum.photos/400/400?grayscale&random=24",
    role: "Fellow",
    industry: "Tech",
    location: "Lagos",
    superpower: "Scaling off-grid solar to 1M households."
  },
  {
    id: 6,
    name: "Sarah Jenkins",
    title: "Prof. of Ethics",
    image: "https://picsum.photos/400/400?grayscale&random=25",
    role: "Mentor",
    industry: "Philosophy",
    location: "Oxford",
    superpower: "Deconstructing modern utilitarianism."
  }
];

const MemberDirectory: React.FC = () => {
  const [activeIndustry, setActiveIndustry] = useState<string | null>(null);
  const [activeRole, setActiveRole] = useState<string | null>(null);
  const [activeLocation, setActiveLocation] = useState<string | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Derived filter options
  const industries = Array.from(new Set(MEMBERS.map(m => m.industry)));
  const locations = Array.from(new Set(MEMBERS.map(m => m.location)));
  const roles = ['Mentor', 'Fellow'];

  const filteredMembers = useMemo(() => {
    return MEMBERS.filter(member => {
      if (activeIndustry && member.industry !== activeIndustry) return false;
      if (activeRole && member.role !== activeRole) return false;
      if (activeLocation && member.location !== activeLocation) return false;
      return true;
    });
  }, [activeIndustry, activeRole, activeLocation]);

  const clearFilters = () => {
    setActiveIndustry(null);
    setActiveRole(null);
    setActiveLocation(null);
  };

  return (
    <div className="min-h-screen bg-sym-dark text-sym-cream pt-24 pb-20">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div>
            <span className="text-sym-gold text-xs uppercase tracking-[0.2em] font-bold block mb-2">The Directory</span>
            <h1 className="font-serif text-3xl md:text-5xl">Fellows & Mentors</h1>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 w-4 h-4" />
                <input 
                    type="text" 
                    placeholder="Search by name or skill..." 
                    className="bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-6 text-sm text-sym-cream focus:outline-none focus:border-sym-gold transition-colors w-full md:w-64"
                />
             </div>
             <button 
                className="md:hidden p-2 border border-white/10 rounded-full hover:bg-white/5"
                onClick={() => setMobileFiltersOpen(true)}
             >
                <SlidersHorizontal className="w-5 h-5" />
             </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-12">
          
          {/* Sidebar Filters (Desktop) */}
          <aside className={`
            fixed inset-0 z-40 bg-sym-dark p-6 md:p-0 md:static md:w-64 md:block md:bg-transparent overflow-y-auto transition-transform duration-300
            ${mobileFiltersOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          `}>
             <div className="flex justify-between items-center md:hidden mb-8">
                <h3 className="font-serif text-2xl">Filters</h3>
                <button onClick={() => setMobileFiltersOpen(false)}>
                    <X className="w-6 h-6" />
                </button>
             </div>

             <div className="space-y-10">
                {/* Role Filter */}
                <div>
                    <h4 className="text-xs uppercase tracking-widest text-white/40 mb-4 font-bold">Role</h4>
                    <div className="space-y-2">
                        {roles.map(role => (
                            <button
                                key={role}
                                onClick={() => setActiveRole(activeRole === role ? null : role)}
                                className={`block w-full text-left text-sm transition-colors ${activeRole === role ? 'text-sym-gold font-medium' : 'text-white/60 hover:text-white'}`}
                            >
                                {role}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Industry Filter */}
                <div>
                    <h4 className="text-xs uppercase tracking-widest text-white/40 mb-4 font-bold">Industry</h4>
                    <div className="space-y-2">
                        {industries.map(ind => (
                            <button
                                key={ind}
                                onClick={() => setActiveIndustry(activeIndustry === ind ? null : ind)}
                                className={`block w-full text-left text-sm transition-colors ${activeIndustry === ind ? 'text-sym-gold font-medium' : 'text-white/60 hover:text-white'}`}
                            >
                                {ind}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Location Filter */}
                <div>
                    <h4 className="text-xs uppercase tracking-widest text-white/40 mb-4 font-bold">Location</h4>
                    <div className="space-y-2">
                        {locations.map(loc => (
                            <button
                                key={loc}
                                onClick={() => setActiveLocation(activeLocation === loc ? null : loc)}
                                className={`block w-full text-left text-sm transition-colors ${activeLocation === loc ? 'text-sym-gold font-medium' : 'text-white/60 hover:text-white'}`}
                            >
                                {loc}
                            </button>
                        ))}
                    </div>
                </div>

                {(activeIndustry || activeRole || activeLocation) && (
                    <button 
                        onClick={clearFilters}
                        className="text-xs uppercase tracking-widest text-red-400 hover:text-red-300 border-b border-red-400/30 pb-1"
                    >
                        Clear All Filters
                    </button>
                )}
             </div>
          </aside>

          {/* Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredMembers.map((member, index) => (
                    <FadeIn key={member.id} delay={index * 100}>
                        <div className="group relative bg-sym-charcoal border border-white/5 hover:border-sym-gold/50 transition-all duration-500 overflow-hidden">
                            {/* Image */}
                            <div className="aspect-[4/5] overflow-hidden relative">
                                <img 
                                    src={member.image} 
                                    alt={member.name} 
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105"
                                />
                                {/* Badge Overlay */}
                                <div className="absolute top-4 right-4">
                                    <span className={`
                                        inline-flex items-center gap-1 px-3 py-1 text-[10px] uppercase tracking-widest font-bold backdrop-blur-md border
                                        ${member.role === 'Mentor' 
                                            ? 'bg-sym-gold/20 border-sym-gold text-sym-gold' 
                                            : 'bg-white/20 border-white/40 text-white'}
                                    `}>
                                        <Award className="w-3 h-3" />
                                        {member.role}
                                    </span>
                                </div>
                            </div>
                            
                            {/* Content */}
                            <div className="p-6">
                                <div className="mb-4">
                                    <h3 className="font-serif text-xl text-sym-cream mb-1">{member.name}</h3>
                                    <p className="text-xs text-white/50 uppercase tracking-wider">{member.title}</p>
                                </div>
                                
                                <div className="flex items-center gap-2 text-xs text-white/40 mb-4">
                                    <MapPin className="w-3 h-3" /> {member.location}
                                    <span className="mx-1">•</span>
                                    <Briefcase className="w-3 h-3" /> {member.industry}
                                </div>

                                <div className="pt-4 border-t border-white/5">
                                    <p className="font-serif italic text-sym-cream/80 text-sm">
                                        "{member.superpower}"
                                    </p>
                                </div>
                            </div>

                            {/* Hover Reveal Action */}
                            <div className="absolute bottom-0 left-0 w-full h-1 bg-sym-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                        </div>
                    </FadeIn>
                ))}
            </div>
            
            {filteredMembers.length === 0 && (
                <div className="text-center py-20 border border-dashed border-white/10 rounded-lg">
                    <p className="text-white/50 font-serif text-xl">No members found matching your criteria.</p>
                    <button onClick={clearFilters} className="mt-4 text-sym-gold text-sm underline">Clear Filters</button>
                </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default MemberDirectory;
