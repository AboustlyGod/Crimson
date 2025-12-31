"use client";

import React, { useState, useEffect, useRef } from 'react';
import FadeIn from './FadeIn';
import { Play, Pause, Volume2, SkipBack, SkipForward, User, MessageSquareQuote, Bookmark, Share2, ArrowLeft, Quote, PenTool, X, Send } from 'lucide-react';

interface Comment {
  id: number;
  expert: string;
  role: string;
  image: string;
  quote: string;
  referencePara: number; // Which paragraph this refers to
}

const COMMENTS: Comment[] = [
  {
    id: 1,
    expert: "Lydia Vane",
    role: "Managing Partner",
    image: "https://picsum.photos/100/100?grayscale&random=60",
    quote: "This assumes that equity risk is evenly distributed. In reality, the 'risk' is often subsidized by family offices.",
    referencePara: 1
  },
  {
    id: 2,
    expert: "Marcus Chen",
    role: "Strategist",
    image: "https://picsum.photos/100/100?grayscale&random=61",
    quote: "Precisely. The salaryman was a product of industrial predictability. That era is mathematically over.",
    referencePara: 3
  }
];

const Manuscript: React.FC<{ onBack?: () => void }> = ({ onBack }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activePara, setActivePara] = useState<number | null>(null);
  
  // Interactive features
  const [selectionRect, setSelectionRect] = useState<{top: number, left: number} | null>(null);
  const [selectedText, setSelectedText] = useState("");
  const [isDrafting, setIsDrafting] = useState(false);
  const [draftContent, setDraftContent] = useState("");

  // Audio simulation
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(p => (p < 100 ? p + 0.1 : 0));
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Selection Logic
  useEffect(() => {
    const handleSelection = () => {
      const selection = window.getSelection();
      if (!selection || selection.isCollapsed) {
        setSelectionRect(null);
        setSelectedText("");
        return;
      }

      const range = selection.getRangeAt(0);
      const container = document.getElementById('manuscript-article');
      
      if (container && container.contains(range.commonAncestorContainer)) {
        const rect = range.getBoundingClientRect();
        // Using fixed positioning coordinates relative to viewport
        setSelectionRect({
          top: rect.top - 60, // Position above text
          left: rect.left + (rect.width / 2) // Center horizontally
        });
        setSelectedText(selection.toString());
      } else {
        setSelectionRect(null);
        setSelectedText("");
      }
    };

    document.addEventListener('selectionchange', handleSelection);
    return () => document.removeEventListener('selectionchange', handleSelection);
  }, []);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleCite = () => {
    if (!selectedText) return;
    setDraftContent(`> "${selectedText}"\n\n`);
    setIsDrafting(true);
    setSelectionRect(null);
    window.getSelection()?.removeAllRanges();
  };

  return (
    <div className="min-h-screen bg-[#f5f5f1] text-[#1a1a1a] transition-colors duration-700">
      {/* Floating Citation Tooltip */}
      {selectionRect && (
        <button 
            onClick={handleCite}
            className="fixed z-[60] bg-[#1a1a1a] text-[#c5a059] px-4 py-2 rounded-full shadow-2xl transform -translate-x-1/2 transition-all animate-in zoom-in duration-200 hover:bg-[#c5a059] hover:text-[#1a1a1a] font-bold text-xs uppercase tracking-widest flex items-center gap-2 border border-[#c5a059]/20"
            style={{ top: selectionRect.top, left: selectionRect.left }}
        >
            <Quote size={12} fill="currentColor" /> Cite & Respond
        </button>
      )}

      {/* Navigation / Back */}
      <nav className="fixed top-0 left-0 w-full bg-[#f5f5f1]/90 backdrop-blur-md border-b border-[#1a1a1a]/10 z-40 py-4 px-6 md:px-12 flex justify-between items-center transition-all">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#1a1a1a]/60 hover:text-[#c5a059] transition-colors group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Return to Library
        </button>
        <div className="font-serif italic text-lg text-[#1a1a1a]">The Manuscript</div>
        <div className="flex gap-4">
          <button className="text-[#1a1a1a]/40 hover:text-[#1a1a1a]"><Bookmark size={18} /></button>
          <button className="text-[#1a1a1a]/40 hover:text-[#1a1a1a]"><Share2 size={18} /></button>
        </div>
      </nav>

      <div className="pt-32 pb-48">
        <div className="container mx-auto px-6 md:px-12 max-w-7xl">
          
          {/* Header */}
          <header className="max-w-3xl mx-auto text-center mb-20">
            <FadeIn>
              <div className="flex items-center justify-center gap-2 text-[#c5a059] mb-6">
                <span className="h-px w-8 bg-[#c5a059]"></span>
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Volume IV • Issue 12</span>
                <span className="h-px w-8 bg-[#c5a059]"></span>
              </div>
              <h1 className="font-altSerif text-5xl md:text-7xl lg:text-8xl leading-[0.9] mb-8 text-[#1a1a1a]">
                The Death of the Salaryman
              </h1>
              <p className="font-sans font-light text-xl text-[#1a1a1a]/60 mb-8 max-w-xl mx-auto leading-relaxed">
                Why the next generation of titans is choosing volatile equity over industrial stability.
              </p>
              
              <div className="flex items-center justify-center gap-4 text-xs uppercase tracking-widest text-[#1a1a1a]/50 border-t border-b border-[#1a1a1a]/10 py-4 w-full md:w-auto md:inline-flex md:px-12">
                <span className="flex items-center gap-2">
                  <User size={12} /> By Alex V. (Fellow)
                </span>
                <span>•</span>
                <span>Oct 14, 2024</span>
                <span>•</span>
                <span>12 Min Read</span>
              </div>
            </FadeIn>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
            
            {/* ARTICLE COLUMN */}
            <article id="manuscript-article" className="lg:col-span-7 lg:col-start-2 font-altSerif text-xl md:text-2xl leading-loose text-[#1a1a1a]/90 space-y-8">
              <FadeIn delay={200}>
                <p className="first-letter:text-7xl first-letter:font-bold first-letter:mr-3 first-letter:float-left first-letter:leading-[0.8]">
                  <span 
                    className="cursor-pointer hover:bg-[#c5a059]/10 transition-colors rounded px-1 -mx-1"
                    onMouseEnter={() => setActivePara(1)}
                    onMouseLeave={() => setActivePara(null)}
                  >
                    The contract was simple: trade forty hours a week for forty years, and receive a pension that would last until the grave. It was the industrial peace treaty. But for those of us born into the digital fragmentation, this treaty was broken before we could even sign it.
                  </span>
                </p>
              </FadeIn>

              <FadeIn delay={300}>
                <p>
                  We are witnessing a fundamental inversion of value. Stability, once the highest asset, has become a liability. In an age of exponential technological turnover, staying in one lane is not safety—it is a guarantee of obsolescence.
                </p>
              </FadeIn>

              <FadeIn delay={400}>
                <blockquote className="border-l-2 border-[#c5a059] pl-6 my-12 italic text-3xl text-[#1a1a1a]">
                  "Volatility is the price of admission for a life that matters."
                </blockquote>
              </FadeIn>

              <FadeIn delay={500}>
                <p>
                  <span 
                    className="cursor-pointer hover:bg-[#c5a059]/10 transition-colors rounded px-1 -mx-1"
                    onMouseEnter={() => setActivePara(3)}
                    onMouseLeave={() => setActivePara(null)}
                  >
                    The salaryman is a relic of a low-variance world. He optimizes for the average. But the world is no longer average; it is governed by power laws. The returns on outlier success—building a protocol, founding a movement, capturing a niche—have never been higher, while the returns on median labor approach zero.
                  </span>
                </p>
              </FadeIn>

              <FadeIn delay={600}>
                <p>
                  This is why we gather in these rooms. Not to exchange business cards, but to build the leverage required to escape the median. We are betting on the texture of our minds, not the security of our titles.
                </p>
              </FadeIn>
              
              <div className="flex items-center justify-center py-12">
                 <div className="w-16 h-px bg-[#1a1a1a]/20"></div>
                 <div className="mx-4 font-serif italic text-[#1a1a1a]/40 text-2xl">fin</div>
                 <div className="w-16 h-px bg-[#1a1a1a]/20"></div>
              </div>

              {/* Explicit Draft Button at bottom */}
              <div className="flex justify-center mt-8">
                 <button 
                    onClick={() => { setDraftContent(""); setIsDrafting(true); }}
                    className="flex items-center gap-2 px-8 py-4 border border-[#1a1a1a]/10 hover:border-[#c5a059] rounded-sm transition-all text-xs uppercase tracking-widest text-[#1a1a1a]/60 hover:text-[#1a1a1a]"
                 >
                    <PenTool size={16} /> Draft Response to Manuscript
                 </button>
              </div>
            </article>

            {/* PEER REVIEW SIDEBAR */}
            <aside className="hidden lg:block lg:col-span-3 lg:col-start-10">
              <div className="sticky top-32 space-y-8">
                <div className="flex items-center gap-2 text-[#c5a059] mb-6 border-b border-[#c5a059]/20 pb-2">
                   <MessageSquareQuote size={18} />
                   <span className="text-[10px] uppercase tracking-widest font-bold">Executive Commentary</span>
                </div>

                {COMMENTS.map((comment) => (
                  <div 
                    key={comment.id}
                    className={`
                      transition-all duration-500 transform
                      ${activePara === comment.referencePara 
                        ? 'opacity-100 translate-x-0 scale-105 shadow-xl bg-white border-[#c5a059]' 
                        : 'opacity-60 translate-x-4 border-transparent hover:opacity-100 hover:translate-x-0'}
                      p-6 bg-[#f0f0eb] border-l-2 rounded-r-lg
                    `}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <img src={comment.image} alt={comment.expert} className="w-8 h-8 rounded-full grayscale object-cover" />
                      <div>
                        <div className="font-serif font-bold text-sm text-[#1a1a1a]">{comment.expert}</div>
                        <div className="text-[10px] uppercase text-[#1a1a1a]/50 tracking-wide">{comment.role}</div>
                      </div>
                    </div>
                    <p className="font-serif italic text-[#1a1a1a]/80 text-lg leading-snug">
                      "{comment.quote}"
                    </p>
                  </div>
                ))}
                
                <div className="p-6 border border-dashed border-[#1a1a1a]/20 rounded text-center">
                    <p className="text-xs text-[#1a1a1a]/40 font-serif italic mb-2">Have a counter-thesis?</p>
                    <button 
                        onClick={() => { setDraftContent(""); setIsDrafting(true); }}
                        className="text-[10px] uppercase tracking-widest font-bold text-[#c5a059] hover:text-[#1a1a1a]"
                    >
                        Submit Critique
                    </button>
                </div>
              </div>
            </aside>

          </div>
        </div>
      </div>

      {/* STICKY AUDIO PLAYER */}
      <div className="fixed bottom-0 left-0 w-full bg-[#1a1a1a] text-[#f5f5f1] border-t border-[#c5a059] z-40 py-4 px-6 md:px-12 transition-transform duration-500 shadow-2xl">
        <div className="container mx-auto max-w-5xl flex items-center justify-between gap-4 md:gap-8">
          
          {/* Info */}
          <div className="flex items-center gap-4 w-1/4">
             <div className="w-10 h-10 bg-[#c5a059] rounded flex items-center justify-center text-[#1a1a1a]">
                <Volume2 size={20} />
             </div>
             <div className="hidden md:block">
                <div className="text-[10px] uppercase tracking-widest text-[#c5a059] mb-0.5">Audio Narrative</div>
                <div className="font-serif text-sm italic opacity-80">Read by the Author</div>
             </div>
          </div>

          {/* Controls */}
          <div className="flex-1 max-w-xl flex flex-col items-center justify-center">
             <div className="flex items-center gap-6 mb-2">
                <button className="text-[#f5f5f1]/40 hover:text-[#c5a059] transition-colors"><SkipBack size={16} /></button>
                <button 
                  onClick={togglePlay}
                  className="w-8 h-8 rounded-full bg-[#f5f5f1] text-[#1a1a1a] flex items-center justify-center hover:bg-[#c5a059] transition-colors"
                >
                   {isPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" className="ml-0.5" />}
                </button>
                <button className="text-[#f5f5f1]/40 hover:text-[#c5a059] transition-colors"><SkipForward size={16} /></button>
             </div>
             <div className="w-full h-1 bg-[#f5f5f1]/10 rounded-full overflow-hidden cursor-pointer group">
                <div 
                  className="h-full bg-[#c5a059] group-hover:bg-[#f5f5f1] transition-all duration-100 ease-linear relative"
                  style={{ width: `${progress}%` }}
                >
                   <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-[#f5f5f1] rounded-full opacity-0 group-hover:opacity-100"></div>
                </div>
             </div>
          </div>

          {/* Time */}
          <div className="w-1/4 text-right font-mono text-xs text-[#f5f5f1]/40">
             {Math.floor((progress/100) * 12)}:{(Math.floor(((progress/100) * 12 * 60) % 60)).toString().padStart(2, '0')} / 12:00
          </div>

        </div>
      </div>

      {/* DISTRACTION-FREE WRITER MODAL */}
      {isDrafting && (
        <div className="fixed inset-0 z-[100] bg-[#f5f5f1] text-[#1a1a1a] flex flex-col animate-in slide-in-from-bottom duration-300">
          
          {/* Toolbar */}
          <div className="flex justify-between items-center p-6 md:px-12 border-b border-[#1a1a1a]/10">
            <div className="flex items-center gap-2">
                <PenTool size={16} className="text-[#c5a059]" />
                <div className="text-xs uppercase tracking-widest text-[#1a1a1a]/40 font-bold">Drafting Critique</div>
            </div>
            <div className="flex items-center gap-4">
               <span className="text-xs text-[#1a1a1a]/40 italic hidden md:inline">Draft saved locally</span>
               <button 
                onClick={() => setIsDrafting(false)}
                className="p-2 hover:bg-[#1a1a1a]/5 rounded-full transition-colors"
               >
                 <X size={24} className="text-[#1a1a1a]/60" />
               </button>
            </div>
          </div>

          {/* Editor Area */}
          <div className="flex-1 max-w-3xl mx-auto w-full p-8 md:p-12 overflow-y-auto">
            <div className="mb-4 text-[#c5a059] font-serif italic text-xl border-b border-[#c5a059]/20 pb-4">
              Responding to: "The Death of the Salaryman"
            </div>
            
            <textarea
              autoFocus
              value={draftContent}
              onChange={(e) => setDraftContent(e.target.value)}
              placeholder="Begin your argument..."
              className="w-full h-full bg-transparent border-none outline-none resize-none font-altSerif text-2xl md:text-3xl text-[#1a1a1a] leading-relaxed placeholder:text-[#1a1a1a]/20"
            />
          </div>

          {/* Footer Actions */}
          <div className="p-6 md:px-12 border-t border-[#1a1a1a]/10 bg-white/50 backdrop-blur-sm flex justify-between items-center">
             <div className="flex gap-4 text-[#1a1a1a]/40">
                <button className="hover:text-[#1a1a1a] transition-colors"><Quote size={20} /></button>
                <button className="hover:text-[#1a1a1a] transition-colors font-serif italic font-bold text-lg">I</button>
                <button className="hover:text-[#1a1a1a] transition-colors font-bold text-lg">B</button>
             </div>
             <button 
               onClick={() => {
                 setIsDrafting(false);
                 setDraftContent("");
               }}
               className="bg-[#1a1a1a] text-[#f5f5f1] px-8 py-3 text-xs uppercase tracking-widest font-bold hover:bg-[#c5a059] hover:text-[#1a1a1a] transition-colors flex items-center gap-2"
             >
                Publish Critique <Send size={16} />
             </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default Manuscript;
