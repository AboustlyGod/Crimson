"use client";

import React, { useState, useEffect, useRef } from 'react';
import FadeIn from './FadeIn';
import { Sparkles, Search, User, Play, MessageSquare, ArrowRight, Loader2, Command, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface SearchResult {
  type: 'person' | 'content' | 'discussion';
  id: string | number;
  title: string;
  subtitle: string;
  meta: string;
  image?: string;
  matchScore: number; // 0-100
  action: string;
}

const MOCK_RESULTS: SearchResult[] = [
  // People Matches
  {
    type: 'person',
    id: 'p1',
    title: 'Lydia Vane',
    subtitle: 'Managing Partner, Sovereign Capital',
    meta: 'Expertise: Macro-Economics, State Funds',
    image: 'https://picsum.photos/400/400?grayscale&random=60',
    matchScore: 98,
    action: 'Request Intro'
  },
  {
    type: 'person',
    id: 'p2',
    title: 'Marcus Chen',
    subtitle: 'Quantitative Strategist',
    meta: 'Expertise: Currency Markets, Geopolitics',
    image: 'https://picsum.photos/400/400?grayscale&random=61',
    matchScore: 85,
    action: 'Request Intro'
  },
  {
    type: 'person',
    id: 'p3',
    title: 'Dr. Aris Thorne',
    subtitle: 'Supply Chain Architect',
    meta: 'Expertise: Global Logistics',
    image: 'https://picsum.photos/400/500?grayscale&random=30',
    matchScore: 72,
    action: 'Request Intro'
  },
  // Library Matches
  {
    type: 'content',
    id: 'c1',
    title: 'Modern Geopolitics',
    subtitle: 'Module 8: The New Silk Road',
    meta: 'Relevant segment at 32:10',
    image: 'https://picsum.photos/400/225?grayscale&random=63',
    matchScore: 94,
    action: 'Play Segment'
  },
  {
    type: 'content',
    id: 'c2',
    title: 'Currency Wars',
    subtitle: 'Audio Series: Ep. 4',
    meta: 'Relevant segment at 14:05',
    image: 'https://picsum.photos/400/225?grayscale&random=64',
    matchScore: 88,
    action: 'Listen'
  },
  // Salon Matches
  {
    type: 'discussion',
    id: 'd1',
    title: 'Post-Nationalism',
    subtitle: 'Started by Dr. Elena Rostova',
    meta: '3 active threads mentioning "Sovereignty"',
    matchScore: 91,
    action: 'Read Thread'
  }
];

const SymposiumIntelligence: React.FC = () => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [requestedIntros, setRequestedIntros] = useState<string[]>([]);

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    setHasSearched(false);
    
    // Simulate AI synthesis time
    setTimeout(() => {
      setResults(MOCK_RESULTS);
      setIsSearching(false);
      setHasSearched(true);
    }, 1500);
  };

  const handleRequestIntro = (id: string) => {
    setRequestedIntros(prev => [...prev, id]);
  };

  return (
    <div className="min-h-screen bg-sym-dark text-sym-cream pt-24 pb-20 overflow-x-hidden">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        
        {/* Header / Brand */}
        <div className={`text-center transition-all duration-700 ${hasSearched ? 'mb-8' : 'mb-16 mt-20'}`}>
          <FadeIn>
            <div className="inline-flex items-center gap-2 text-sym-gold mb-4 border border-sym-gold/20 px-3 py-1 rounded-full bg-sym-gold/5">
              <Sparkles size={14} className="animate-pulse" />
              <span className="text-[10px] uppercase tracking-widest font-bold">Symposium Intelligence</span>
            </div>
            {!hasSearched && (
              <h1 className="font-serif text-3xl md:text-5xl mb-4 text-white">
                How may I assist your inquiry?
              </h1>
            )}
          </FadeIn>
        </div>

        {/* SEARCH BAR INTERFACE */}
        <div className="relative max-w-2xl mx-auto z-20">
            {/* The "Glowing Aura" - dynamic shadow based on focus/loading */}
            <div className={`
                absolute inset-0 rounded-lg transition-all duration-500 pointer-events-none
                ${isSearching 
                    ? 'bg-sym-gold/20 blur-xl animate-pulse' 
                    : isFocused 
                        ? 'bg-sym-gold/10 blur-lg scale-105' 
                        : 'bg-transparent blur-none scale-100'}
            `}></div>

            <form onSubmit={handleSearch} className="relative group">
                <div className={`
                    flex items-center bg-sym-charcoal border transition-all duration-300 rounded-lg p-2
                    ${isFocused || isSearching ? 'border-sym-gold shadow-lg shadow-sym-gold/10' : 'border-white/10 hover:border-white/30'}
                `}>
                    <div className="pl-4 pr-3 text-sym-gold">
                        {isSearching ? <Loader2 size={24} className="animate-spin" /> : <Command size={24} />}
                    </div>
                    
                    <input
                        ref={inputRef}
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        placeholder="e.g. Who understands Sovereign Wealth Funds?"
                        className="flex-grow bg-transparent border-none outline-none text-lg md:text-xl font-serif text-sym-cream placeholder:text-white/20 py-4"
                    />

                    <button 
                        type="submit"
                        disabled={!query.trim() || isSearching}
                        className={`
                            px-6 py-3 rounded text-xs uppercase tracking-widest font-bold transition-all duration-300 flex items-center gap-2
                            ${query.trim() && !isSearching ? 'bg-sym-gold text-sym-dark hover:bg-white' : 'bg-white/5 text-white/20 cursor-not-allowed'}
                        `}
                    >
                        Inquire <ArrowRight size={14} />
                    </button>
                </div>
            </form>

            {!hasSearched && !isSearching && (
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    {['Market Volatility', 'Renaissance Art', 'Bio-Hacking', 'Seed Capital'].map((tag, i) => (
                        <FadeIn key={tag} delay={i * 100}>
                            <button 
                                onClick={() => { setQuery(tag); if(inputRef.current) inputRef.current.focus(); }}
                                className="px-4 py-2 border border-white/5 bg-white/5 rounded-full text-xs text-white/50 hover:text-sym-gold hover:border-sym-gold/30 transition-colors"
                            >
                                {tag}
                            </button>
                        </FadeIn>
                    ))}
                </div>
            )}
        </div>

        {/* RESULTS ENGINE */}
        {hasSearched && (
            <div className="mt-16 space-y-16 animate-in fade-in slide-in-from-bottom-8 duration-700">
                
                {/* 1. PEOPLE MATCHES */}
                <section>
                    <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-4">
                        <User className="text-sym-gold" size={20} />
                        <h2 className="font-serif text-2xl text-sym-cream">The Network Matches</h2>
                        <span className="text-xs text-white/40 uppercase tracking-widest ml-auto">3 Verified Experts</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {results.filter(r => r.type === 'person').map((person, idx) => (
                            <FadeIn key={person.id} delay={idx * 100}>
                                <div className="group bg-sym-charcoal border border-white/5 hover:border-sym-gold/30 p-6 rounded-sm transition-all duration-300 hover:shadow-xl hover:shadow-black/40">
                                    <div className="flex items-start justify-between mb-6">
                                        <div className="relative">
                                            <img src={person.image} alt={person.title} className="w-16 h-16 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                                            <div className="absolute -bottom-1 -right-1 bg-sym-dark rounded-full p-0.5">
                                                <div className="w-4 h-4 bg-sym-gold rounded-full border-2 border-sym-dark"></div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-2xl font-serif text-sym-gold">{person.matchScore}%</div>
                                            <div className="text-[10px] uppercase text-white/30 tracking-widest">Match</div>
                                        </div>
                                    </div>
                                    
                                    <h3 className="font-serif text-xl mb-1 text-white">{person.title}</h3>
                                    <p className="text-xs text-sym-gold uppercase tracking-wider mb-3">{person.subtitle}</p>
                                    <p className="text-sm text-white/60 font-light mb-6 border-l-2 border-white/10 pl-3">
                                        {person.meta}
                                    </p>

                                    <button 
                                        onClick={() => handleRequestIntro(person.id as string)}
                                        disabled={requestedIntros.includes(person.id as string)}
                                        className={`
                                            w-full py-3 text-xs uppercase tracking-widest font-bold border transition-colors flex items-center justify-center gap-2
                                            ${requestedIntros.includes(person.id as string) 
                                                ? 'bg-green-900/20 border-green-900/50 text-green-500 cursor-default' 
                                                : 'border-white/20 text-white/60 hover:border-sym-gold hover:text-sym-gold'}
                                        `}
                                    >
                                        {requestedIntros.includes(person.id as string) ? (
                                            <>Request Sent <CheckCircle2 size={14} /></>
                                        ) : (
                                            person.action
                                        )}
                                    </button>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </section>

                {/* 2. LIBRARY MATCHES */}
                <section>
                    <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-4">
                        <Play className="text-sym-gold" size={20} />
                        <h2 className="font-serif text-2xl text-sym-cream">The Archives</h2>
                        <span className="text-xs text-white/40 uppercase tracking-widest ml-auto">2 Segments Found</span>
                    </div>

                    <div className="space-y-4">
                        {results.filter(r => r.type === 'content').map((item, idx) => (
                            <FadeIn key={item.id} delay={idx * 100 + 200}>
                                <div className="group flex flex-col md:flex-row gap-6 bg-sym-charcoal/50 border border-white/5 hover:border-white/20 p-4 transition-colors">
                                    <div className="w-full md:w-48 aspect-video relative overflow-hidden flex-shrink-0">
                                        <img src={item.image} alt={item.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white group-hover:bg-sym-gold group-hover:text-sym-dark transition-all">
                                                <Play size={16} fill="currentColor" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex-grow flex flex-col justify-center">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="font-serif text-xl text-sym-cream">{item.title}</h3>
                                            <span className="px-2 py-0.5 text-[10px] uppercase tracking-widest bg-white/5 text-white/40 border border-white/5 rounded">
                                                {item.type === 'content' ? 'Video' : 'Audio'}
                                            </span>
                                        </div>
                                        <p className="text-sm text-sym-gold uppercase tracking-widest mb-2">{item.subtitle}</p>
                                        <p className="text-sm text-white/60 font-mono">{item.meta}</p>
                                    </div>
                                    <div className="flex items-center md:px-4">
                                        <button className="text-xs uppercase tracking-widest text-white/40 hover:text-white flex items-center gap-2 group-hover:translate-x-1 transition-all">
                                            Access Content <ArrowUpRight size={14} />
                                        </button>
                                    </div>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </section>

                {/* 3. SALON MATCHES */}
                <section>
                    <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-4">
                        <MessageSquare className="text-sym-gold" size={20} />
                        <h2 className="font-serif text-2xl text-sym-cream">The Discourse</h2>
                        <span className="text-xs text-white/40 uppercase tracking-widest ml-auto">Active Threads</span>
                    </div>
                    
                    <div className="grid grid-cols-1">
                        {results.filter(r => r.type === 'discussion').map((thread, idx) => (
                            <FadeIn key={thread.id} delay={idx * 100 + 400}>
                                <div className="bg-gradient-to-r from-sym-charcoal to-sym-dark border border-white/5 p-6 md:px-8 flex items-center justify-between group hover:border-sym-gold/30 transition-colors">
                                    <div>
                                        <h3 className="font-serif text-xl text-sym-cream mb-2 italic">"{thread.title}"</h3>
                                        <p className="text-xs text-sym-gold uppercase tracking-widest mb-1">{thread.subtitle}</p>
                                        <p className="text-sm text-white/50">{thread.meta}</p>
                                    </div>
                                    <button className="h-10 w-10 border border-white/10 rounded-full flex items-center justify-center text-white/40 group-hover:bg-sym-gold group-hover:text-sym-dark group-hover:border-sym-gold transition-all">
                                        <ArrowRight size={18} />
                                    </button>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </section>

                <div className="pt-12 text-center">
                    <p className="text-xs text-white/30 uppercase tracking-widest">
                        Intelligence generated by Symposium AI Model v2.4 • Confidential
                    </p>
                </div>

            </div>
        )}

      </div>
    </div>
  );
};

export default SymposiumIntelligence;
