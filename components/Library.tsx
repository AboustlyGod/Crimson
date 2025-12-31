"use client";

import React, { useState } from 'react';
import FadeIn from './FadeIn';
import { Play, Pause, Clock, FileText, Download, Headphones, MoreHorizontal, X, SkipForward, Volume2, Bookmark, Share2, Quote } from 'lucide-react';

interface ContentItem {
  id: number;
  title: string;
  author: string;
  duration: string;
  image: string;
  type: 'video' | 'audio';
  progress?: number; // 0-100
}

interface Syllabus {
  id: number;
  title: string;
  description: string;
  items: ContentItem[];
}

interface ReadingItem {
  id: number;
  title: string;
  author: string;
  type: 'PDF' | 'EPUB';
  size: string;
}

const HERO_CONTENT: ContentItem = {
  id: 0,
  title: "The Architecture of Power",
  author: "Dr. Julian Vance",
  duration: "45 min",
  image: "https://picsum.photos/1920/1080?grayscale&blur=2",
  type: 'video',
  progress: 35
};

const SYLLABI: Syllabus[] = [
  {
    id: 1,
    title: "The Founder's Dilemma",
    description: "Navigating the psychological toll of scaling.",
    items: [
      { id: 101, title: "Ego vs. Outcome", author: "Lydia Vane", duration: "22 min", type: 'video', image: "https://picsum.photos/400/225?grayscale&random=60" },
      { id: 102, title: "The Stoic CEO", author: "Marcus Aurelius II", duration: "55 min", type: 'audio', image: "https://picsum.photos/400/225?grayscale&random=61" },
      { id: 103, title: "Firing Your Friends", author: "Sarah Jenkins", duration: "18 min", type: 'video', image: "https://picsum.photos/400/225?grayscale&random=62" },
    ]
  },
  {
    id: 2,
    title: "Modern Geopolitics",
    description: "Understanding the shifting poles of global influence.",
    items: [
      { id: 201, title: "The New Silk Road", author: "Dr. Aris Thorne", duration: "34 min", type: 'video', image: "https://picsum.photos/400/225?grayscale&random=63" },
      { id: 202, title: "Currency Wars", author: "Marcus Chen", duration: "41 min", type: 'audio', image: "https://picsum.photos/400/225?grayscale&random=64" },
      { id: 203, title: "Post-Nationalism", author: "Elena Rostova", duration: "29 min", type: 'video', image: "https://picsum.photos/400/225?grayscale&random=65" },
    ]
  }
];

const READINGS: ReadingItem[] = [
  { id: 301, title: "The Sovereign Individual (Annotated)", author: "James Dale Davidson", type: 'PDF', size: "2.4 MB" },
  { id: 302, title: "Meditations on Moloch", author: "Scott Alexander", type: 'EPUB', size: "1.1 MB" },
  { id: 303, title: "Industrial Society & Future", author: "Theodore K.", type: 'PDF', size: "4.5 MB" },
  { id: 304, title: "Notes on Network States", author: "Balaji S.", type: 'PDF', size: "3.2 MB" },
];

const Library: React.FC = () => {
  const [activeAudio, setActiveAudio] = useState<ContentItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayAudio = (item: ContentItem) => {
    if (activeAudio?.id === item.id) {
      setIsPlaying(!isPlaying);
    } else {
      setActiveAudio(item);
      setIsPlaying(true);
    }
  };

  return (
    <div className="min-h-screen bg-sym-dark text-sym-cream pt-20 pb-32">
      
      {/* --- HERO SECTION: THE KEYNOTE --- */}
      <section className="relative w-full aspect-[16/9] md:aspect-[21/9] lg:h-[70vh] group overflow-hidden">
        <div className="absolute inset-0 bg-sym-charcoal">
             <img 
               src={HERO_CONTENT.image} 
               alt={HERO_CONTENT.title} 
               className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000 ease-in-out" 
             />
             <div className="absolute inset-0 bg-gradient-to-t from-sym-dark via-sym-dark/20 to-transparent"></div>
             <div className="absolute inset-0 bg-gradient-to-r from-sym-dark/80 via-transparent to-transparent"></div>
        </div>

        <div className="absolute inset-0 container mx-auto px-6 md:px-12 flex flex-col justify-end pb-12 md:pb-24">
           <FadeIn>
              <div className="flex items-center gap-3 text-sym-gold text-xs uppercase tracking-widest font-bold mb-4">
                 <span className="bg-sym-gold/20 px-2 py-1">Keynote of the Week</span>
                 <span>{HERO_CONTENT.duration}</span>
              </div>
              
              <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl mb-4 max-w-4xl text-balance leading-tight">
                 {HERO_CONTENT.title}
              </h1>
              
              <p className="text-xl text-white/70 font-light mb-8 flex items-center gap-2">
                 <span>with</span>
                 <span className="text-white font-serif italic">{HERO_CONTENT.author}</span>
              </p>

              <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                 <button className="bg-sym-cream text-sym-dark px-8 py-4 text-xs uppercase tracking-widest font-bold hover:bg-sym-gold transition-colors flex items-center gap-3">
                    <Play size={16} fill="currentColor" /> Resume Playback
                 </button>
                 <button className="px-8 py-4 text-xs uppercase tracking-widest font-bold border border-white/20 hover:border-white transition-colors flex items-center gap-3">
                    <Bookmark size={16} /> Add to List
                 </button>
              </div>

              {/* Progress Bar */}
              <div className="mt-8 max-w-md w-full">
                 <div className="flex justify-between text-[10px] uppercase tracking-widest text-white/40 mb-2">
                    <span>15:45</span>
                    <span>{HERO_CONTENT.duration}</span>
                 </div>
                 <div className="h-1 bg-white/10 w-full overflow-hidden">
                    <div className="h-full bg-sym-gold w-[35%]"></div>
                 </div>
              </div>
           </FadeIn>
        </div>
      </section>

      <div className="container mx-auto px-6 md:px-12 mt-12 md:mt-20 space-y-20">
        
        {/* --- CURATED SYLLABI --- */}
        {SYLLABI.map((syllabus) => (
           <section key={syllabus.id}>
              <div className="mb-8 flex items-end justify-between">
                 <div>
                    <h2 className="font-serif text-3xl mb-2">{syllabus.title}</h2>
                    <p className="text-white/50 font-light text-sm">{syllabus.description}</p>
                 </div>
                 <button className="text-[10px] uppercase tracking-widest text-sym-gold hover:text-white transition-colors">View All</button>
              </div>

              {/* Horizontal Scroll Container */}
              <div className="flex gap-6 overflow-x-auto pb-8 -mx-6 px-6 scrollbar-hide snap-x">
                 {syllabus.items.map((item) => (
                    <div key={item.id} className="group relative flex-shrink-0 w-80 md:w-96 snap-center cursor-pointer">
                       <div className="aspect-video bg-sym-charcoal overflow-hidden border border-white/5 relative mb-4">
                          <img 
                            src={item.image} 
                            alt={item.title} 
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" 
                          />
                          {/* Overlay Icon */}
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                             <div className="w-12 h-12 rounded-full bg-sym-cream/90 flex items-center justify-center text-sym-dark transform scale-90 group-hover:scale-100 transition-transform">
                                {item.type === 'video' ? <Play size={20} fill="currentColor" /> : <Headphones size={20} />}
                             </div>
                          </div>
                          <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-md px-2 py-1 text-[10px] font-bold uppercase tracking-widest">
                             {item.duration}
                          </div>
                       </div>
                       
                       <h3 className="font-serif text-lg leading-tight mb-1 group-hover:text-sym-gold transition-colors">{item.title}</h3>
                       <p className="text-xs text-white/50 uppercase tracking-wider">{item.author}</p>
                       
                       {item.type === 'audio' && (
                          <button 
                            onClick={(e) => { e.stopPropagation(); handlePlayAudio(item); }}
                            className="absolute top-2 right-2 p-2 bg-sym-dark/80 backdrop-blur text-white hover:text-sym-gold rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                             <Headphones size={14} />
                          </button>
                       )}
                    </div>
                 ))}
              </div>
           </section>
        ))}


        {/* --- THE READING LIST --- */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 border-t border-white/5">
           <div className="lg:col-span-4">
              <span className="text-sym-gold text-xs uppercase tracking-widest font-bold block mb-4">The Archives</span>
              <h2 className="font-serif text-4xl mb-6">Required Reading</h2>
              <p className="text-white/60 font-light leading-relaxed mb-8">
                 Essential texts curated by the committee. These whitepapers and manuscripts provide the theoretical framework for this month's discourse.
              </p>
              <div className="p-6 bg-sym-charcoal border border-white/5">
                 <Quote className="text-sym-gold mb-4 opacity-50" size={24} />
                 <p className="font-serif italic text-lg text-white/80 mb-4">
                    "A room without books is like a body without a soul."
                 </p>
                 <span className="text-xs uppercase tracking-widest text-white/40">— Cicero</span>
              </div>
           </div>

           <div className="lg:col-span-8">
              <div className="space-y-0 divide-y divide-white/5 border-t border-b border-white/5">
                 {READINGS.map((read) => (
                    <div key={read.id} className="group py-6 flex items-center justify-between hover:bg-white/5 transition-colors px-4 -mx-4">
                       <div className="flex items-start gap-4">
                          <div className="p-3 bg-white/5 text-sym-gold rounded">
                             <FileText size={20} />
                          </div>
                          <div>
                             <h4 className="font-serif text-xl text-sym-cream group-hover:text-sym-gold transition-colors">{read.title}</h4>
                             <div className="flex items-center gap-3 text-xs text-white/40 uppercase tracking-widest mt-1">
                                <span>{read.author}</span>
                                <span>•</span>
                                <span>{read.type}</span>
                                <span>•</span>
                                <span>{read.size}</span>
                             </div>
                          </div>
                       </div>
                       
                       <button className="p-3 text-white/40 hover:text-sym-gold hover:bg-sym-gold/10 rounded-full transition-all">
                          <Download size={20} />
                       </button>
                    </div>
                 ))}
              </div>
              <div className="mt-8 text-center">
                 <button className="text-xs uppercase tracking-widest text-white/40 hover:text-white transition-colors">View Complete Archive</button>
              </div>
           </div>
        </section>

      </div>

      {/* --- AUDIO MODE (MINI PLAYER) --- */}
      <div className={`fixed bottom-0 left-0 w-full bg-sym-charcoal border-t border-sym-gold/20 z-40 transition-transform duration-500 ${activeAudio ? 'translate-y-0' : 'translate-y-full'}`}>
         {activeAudio && (
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
               
               {/* Track Info */}
               <div className="flex items-center gap-4 w-1/3">
                  <div className="w-12 h-12 bg-black/20 overflow-hidden hidden md:block">
                     <img src={activeAudio.image} alt="Art" className="w-full h-full object-cover opacity-80" />
                  </div>
                  <div>
                     <h4 className="font-serif text-sm text-sym-cream line-clamp-1">{activeAudio.title}</h4>
                     <p className="text-[10px] uppercase tracking-widest text-sym-gold">{activeAudio.author}</p>
                  </div>
               </div>

               {/* Controls */}
               <div className="flex flex-col items-center justify-center w-1/3">
                  <div className="flex items-center gap-6">
                     <button className="text-white/40 hover:text-white"><SkipForward size={16} className="rotate-180" /></button>
                     <button 
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="w-10 h-10 bg-sym-cream text-sym-dark rounded-full flex items-center justify-center hover:bg-sym-gold transition-colors"
                     >
                        {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
                     </button>
                     <button className="text-white/40 hover:text-white"><SkipForward size={16} /></button>
                  </div>
                  {/* Scrubber */}
                  <div className="w-full max-w-xs h-1 bg-white/10 rounded-full mt-3 overflow-hidden group cursor-pointer">
                     <div className="h-full bg-sym-gold w-1/3 group-hover:bg-white transition-colors"></div>
                  </div>
               </div>

               {/* Extra Actions */}
               <div className="flex items-center justify-end gap-4 w-1/3">
                  <button className="text-white/40 hover:text-white hidden md:block"><Volume2 size={16} /></button>
                  <button className="text-white/40 hover:text-white"><MoreHorizontal size={16} /></button>
                  <button 
                     onClick={() => setActiveAudio(null)}
                     className="text-white/40 hover:text-red-400 ml-4"
                  >
                     <X size={20} />
                  </button>
               </div>

            </div>
         )}
      </div>

    </div>
  );
};

export default Library;
