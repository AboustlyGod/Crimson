"use client";

import React, { useState, useEffect } from 'react';
import FadeIn from './FadeIn';
import { BookOpen, Clock, Quote, PenTool, ThumbsUp, AlertCircle, X, Send, Search, MessageSquare } from 'lucide-react';

interface Topic {
  id: number;
  question: string;
  author: string;
  role: string;
  daysActive: number;
  citationCount: number;
  preview: string;
}

interface Post {
  id: number;
  author: string;
  authorRole: string;
  authorImage: string;
  content: string; // HTML string for rich text simulation
  endorsements: number;
  challenges: number;
  timestamp: string;
}

const TOPICS: Topic[] = [
  {
    id: 1,
    question: "Is universal basic income inevitable in the age of AGI?",
    author: "Dr. Elena Rostova",
    role: "Fellow",
    daysActive: 3,
    citationCount: 12,
    preview: "The decoupling of labor from productivity suggests a new social contract is required..."
  },
  {
    id: 2,
    question: "The Ethics of Gene Editing: Where is the line?",
    author: "Julian Vance",
    role: "Mentor",
    daysActive: 5,
    citationCount: 28,
    preview: "We are approaching a point where biological inequality could become entrenched..."
  },
  {
    id: 3,
    question: "Does Stoicism suppress necessary political anger?",
    author: "Sarah Jenkins",
    role: "Mentor",
    daysActive: 1,
    citationCount: 6,
    preview: "A critique of modern corporate Stoicism as a tool for compliance..."
  }
];

const THREAD_CONTENT: Post[] = [
  {
    id: 101,
    author: "Dr. Elena Rostova",
    authorRole: "Fellow",
    authorImage: "https://picsum.photos/400/400?grayscale&random=21",
    timestamp: "Oct 12, 2024",
    endorsements: 45,
    challenges: 12,
    content: `
      <p>The decoupling of labor from productivity suggests a new social contract is required. As Artificial General Intelligence (AGI) begins to outperform humans in cognitive tasks, the economic value of human labor approaches zero in many sectors.</p>
      <br/>
      <p>Historically, technological revolutions created new jobs. However, the <strong>cognitive revolution</strong> differs fundamentally. It does not merely automate muscle; it automates the mind. If the marginal cost of intelligence drops to near-zero, the labor-for-income model collapses.</p>
      <br/>
      <p>We must therefore ask: Is UBI a capitulation to obsolescence, or the foundation of a new creative renaissance? I argue the latter, provided it is coupled with a cultural shift that values <em>pursuit</em> over <em>production</em>.</p>
    `
  },
  {
    id: 102,
    author: "Marcus Chen",
    authorRole: "Fellow",
    authorImage: "https://picsum.photos/400/400?grayscale&random=22",
    timestamp: "Oct 13, 2024",
    endorsements: 18,
    challenges: 4,
    content: `
      <p>I must challenge the premise that human labor's value approaches zero. This assumes value is purely economic output. What of <strong>connection</strong>? What of <strong>care</strong>?</p>
      <br/>
      <p>A machine may diagnose a patient more accurately than a doctor, but can it offer the same solace? We risk defining "utility" too narrowly. UBI may be necessary, but it is a bandage on a spiritual wound if we do not redefine purpose itself.</p>
    `
  }
];

const DigitalSalon: React.FC = () => {
  const [activeTopicId, setActiveTopicId] = useState<number>(1);
  const [isDrafting, setIsDrafting] = useState(false);
  const [selectionRect, setSelectionRect] = useState<{top: number, left: number} | null>(null);
  const [selectedText, setSelectedText] = useState("");
  const [draftContent, setDraftContent] = useState("");

  const activeTopic = TOPICS.find(t => t.id === activeTopicId);

  // Handle Text Selection for Inline Citations
  useEffect(() => {
    const handleSelection = () => {
      const selection = window.getSelection();
      if (selection && selection.toString().length > 0) {
        const range = selection.getRangeAt(0);
        const rect = range.getBoundingClientRect();
        
        // Only show if selection is within the discourse container
        const container = document.getElementById('discourse-container');
        if (container && container.contains(range.commonAncestorContainer)) {
           setSelectedText(selection.toString());
           setSelectionRect({
             top: rect.top + window.scrollY - 50, // Position above
             left: rect.left + (rect.width / 2) - 60 // Center
           });
        }
      } else {
        setSelectionRect(null);
        setSelectedText("");
      }
    };

    document.addEventListener('selectionchange', handleSelection);
    return () => document.removeEventListener('selectionchange', handleSelection);
  }, []);

  const handleCitationClick = () => {
    setIsDrafting(true);
    setDraftContent(`> "${selectedText}"\n\nMy counter-argument is...`);
    setSelectionRect(null);
    // Clear selection
    window.getSelection()?.removeAllRanges();
  };

  return (
    <div className="min-h-screen bg-sym-dark text-sym-cream pt-20 flex flex-col md:flex-row h-screen overflow-hidden">
      
      {/* LEFT COLUMN: TOPIC STREAM */}
      <aside className="w-full md:w-1/3 lg:w-1/4 bg-sym-charcoal border-r border-white/5 flex flex-col h-full z-10">
        <div className="p-6 border-b border-white/5 bg-sym-dark/50">
          <h2 className="font-serif text-xl text-sym-gold mb-1">The Digital Salon</h2>
          <p className="text-xs text-white/40 uppercase tracking-widest">Dialectics & Discourse</p>
          
          <div className="relative mt-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Filter topics..." 
              className="w-full bg-white/5 border border-white/10 rounded-sm py-2 pl-10 pr-4 text-xs text-white placeholder-white/20 focus:outline-none focus:border-sym-gold transition-colors"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {TOPICS.map(topic => (
            <button
              key={topic.id}
              onClick={() => setActiveTopicId(topic.id)}
              className={`w-full text-left p-6 border-b border-white/5 transition-all hover:bg-white/5 group ${
                activeTopicId === topic.id ? 'bg-white/5 border-l-2 border-l-sym-gold' : 'border-l-2 border-l-transparent'
              }`}
            >
              <h3 className={`font-serif text-lg mb-2 leading-tight ${activeTopicId === topic.id ? 'text-sym-cream' : 'text-white/70 group-hover:text-sym-cream'}`}>
                {topic.question}
              </h3>
              
              <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-white/40 mt-3">
                <span>{topic.role === 'Mentor' ? '★ ' : ''}{topic.author}</span>
                <div className="flex gap-3">
                   <span className="flex items-center gap-1"><Clock size={10} /> {topic.daysActive}d</span>
                   <span className="flex items-center gap-1"><Quote size={10} /> {topic.citationCount}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </aside>


      {/* RIGHT COLUMN: THE DISCOURSE */}
      <main className="flex-1 bg-sym-dark relative flex flex-col h-full">
        {/* Floating Citation Tooltip */}
        {selectionRect && (
          <div 
            className="fixed z-50 bg-sym-gold text-sym-dark px-4 py-2 rounded shadow-lg transform -translate-x-1/2 transition-all animate-in zoom-in duration-200 cursor-pointer hover:bg-white font-bold text-xs uppercase tracking-widest flex items-center gap-2"
            style={{ top: selectionRect.top, left: selectionRect.left }}
            onClick={handleCitationClick}
          >
            <Quote size={12} /> Cite & Challenge
          </div>
        )}

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 md:p-12 lg:px-24 pb-32" id="discourse-container">
          {activeTopic && (
            <FadeIn>
              {/* Topic Header */}
              <header className="mb-12 border-b border-white/10 pb-8">
                <div className="flex items-center gap-2 mb-4 text-sym-gold text-xs uppercase tracking-widest font-bold">
                  <span className="bg-sym-gold/10 px-2 py-1 rounded">Open Question</span>
                  <span>•</span>
                  <span>Started by {activeTopic.author}</span>
                </div>
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-sym-cream leading-tight mb-6">
                  {activeTopic.question}
                </h1>
                <div className="flex items-center gap-4 text-white/40 text-sm">
                  <span className="flex items-center gap-2"><Clock size={16} /> Active for {activeTopic.daysActive} days</span>
                  <span className="flex items-center gap-2"><Quote size={16} /> {activeTopic.citationCount} Citations</span>
                </div>
              </header>

              {/* Threads */}
              <div className="space-y-12">
                {THREAD_CONTENT.map((post, index) => (
                  <article key={post.id} className={`relative pl-8 md:pl-0 ${index > 0 ? 'mt-12 pt-12 border-t border-white/5' : ''}`}>
                    
                    {/* Author Metadata */}
                    <div className="flex items-center gap-4 mb-6">
                      <img src={post.authorImage} alt={post.author} className="w-10 h-10 rounded-full grayscale object-cover" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-serif text-lg text-sym-cream">{post.author}</span>
                          <span className={`text-[10px] uppercase tracking-widest px-2 py-0.5 border ${
                            post.authorRole === 'Mentor' ? 'border-sym-gold text-sym-gold' : 'border-white/30 text-white/50'
                          }`}>
                            {post.authorRole}
                          </span>
                        </div>
                        <span className="text-xs text-white/30">{post.timestamp}</span>
                      </div>
                    </div>

                    {/* Content - Editorial Style */}
                    <div 
                      className="prose prose-invert prose-lg max-w-none font-altSerif text-sym-cream/90 leading-relaxed text-xl"
                      dangerouslySetInnerHTML={{ __html: post.content }}
                    />

                    {/* Action Bar */}
                    <div className="mt-8 flex items-center gap-6">
                      <button className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/40 hover:text-sym-gold transition-colors group">
                        <ThumbsUp size={16} className="group-hover:stroke-sym-gold" />
                        <span className="group-hover:text-sym-cream">Endorse ({post.endorsements})</span>
                      </button>
                      <button className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/40 hover:text-red-400 transition-colors group">
                        <AlertCircle size={16} className="group-hover:stroke-red-400" />
                        <span className="group-hover:text-sym-cream">Challenge ({post.challenges})</span>
                      </button>
                    </div>

                  </article>
                ))}
              </div>
            </FadeIn>
          )}
        </div>

        {/* Sticky Action Footer */}
        <div className="absolute bottom-0 left-0 w-full bg-sym-dark/95 backdrop-blur-md border-t border-white/10 p-6 flex justify-between items-center z-20">
           <div className="hidden md:block text-xs text-white/40 uppercase tracking-widest">
              Select text to cite specifically.
           </div>
           <button 
             onClick={() => setIsDrafting(true)}
             className="bg-sym-cream text-sym-dark px-8 py-3 text-xs uppercase tracking-widest font-bold hover:bg-sym-gold transition-colors flex items-center gap-2 ml-auto"
           >
              <PenTool size={16} /> Draft Response
           </button>
        </div>
      </main>

      {/* DISTRACTION-FREE WRITER MODAL */}
      {isDrafting && (
        <div className="fixed inset-0 z-[100] bg-sym-cream text-sym-dark flex flex-col animate-in slide-in-from-bottom duration-300">
          
          {/* Toolbar */}
          <div className="flex justify-between items-center p-6 md:px-12 border-b border-sym-dark/10">
            <div className="text-xs uppercase tracking-widest text-sym-dark/40 font-bold">Drafting Response</div>
            <div className="flex items-center gap-4">
               <span className="text-xs text-sym-dark/40 italic hidden md:inline">Draft saved locally</span>
               <button 
                onClick={() => setIsDrafting(false)}
                className="p-2 hover:bg-sym-dark/5 rounded-full transition-colors"
               >
                 <X size={24} className="text-sym-dark/60" />
               </button>
            </div>
          </div>

          {/* Editor Area */}
          <div className="flex-1 max-w-3xl mx-auto w-full p-8 md:p-12 overflow-y-auto">
            <div className="mb-2 text-sym-gold font-serif italic text-xl">
              Replying to: {activeTopic?.question}
            </div>
            
            <textarea
              autoFocus
              value={draftContent}
              onChange={(e) => setDraftContent(e.target.value)}
              placeholder="Begin your argument..."
              className="w-full h-full bg-transparent border-none outline-none resize-none font-altSerif text-2xl md:text-3xl text-sym-dark leading-relaxed placeholder:text-sym-dark/20"
            />
          </div>

          {/* Footer Actions */}
          <div className="p-6 md:px-12 border-t border-sym-dark/10 bg-white/50 backdrop-blur-sm flex justify-between items-center">
             <div className="flex gap-4 text-sym-dark/40">
                <button className="hover:text-sym-dark transition-colors"><Quote size={20} /></button>
                <button className="hover:text-sym-dark transition-colors font-serif italic font-bold text-lg">I</button>
                <button className="hover:text-sym-dark transition-colors font-bold text-lg">B</button>
             </div>
             <button 
               onClick={() => {
                 setIsDrafting(false);
                 setDraftContent("");
                 // Here you would typically submit to API
               }}
               className="bg-sym-dark text-sym-cream px-8 py-3 text-xs uppercase tracking-widest font-bold hover:bg-sym-gold hover:text-sym-dark transition-colors flex items-center gap-2"
             >
                Publish Argument <Send size={16} />
             </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default DigitalSalon;
