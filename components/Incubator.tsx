"use client";

import React from 'react';
import FadeIn from './FadeIn';
import { Shield, TrendingUp, Users, Lock, ChevronRight, Briefcase, Code, Scale, Coins, Zap, Activity } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  abstract: string;
  stage: 'Ideation' | 'Prototype' | 'Validation' | 'Scaling';
  progress: number;
  needs: string[];
  owner: string;
}

interface Expert {
  id: number;
  name: string;
  role: string;
  image: string;
  status: 'Reviewing' | 'Available';
}

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Aether: Decentralized Compute",
    abstract: "A protocol for renting idle GPU power from consumer devices to train LLMs, utilizing zero-knowledge proofs for privacy verification.",
    stage: 'Prototype',
    progress: 45,
    needs: ['Need Engineering', 'Need Seed Capital'],
    owner: "Alex V."
  },
  {
    id: 2,
    title: "Project Cicero",
    abstract: "AI-driven legal counsel that parses centuries of case law to predict litigation outcomes with 94% accuracy.",
    stage: 'Validation',
    progress: 70,
    needs: ['Need Legal Advice', 'Strategic Partner'],
    owner: "Sarah J."
  },
  {
    id: 3,
    title: "VitaLong",
    abstract: "Bio-wearable for continuous glucose and cortisol monitoring, integrated with a personalized peptide delivery system.",
    stage: 'Ideation',
    progress: 20,
    needs: ['Need Seed Capital', 'FDA Consultant'],
    owner: "Dr. Aris T."
  },
  {
    id: 4,
    title: "Orbital Cleanse",
    abstract: "Autonomous satellite swarms designed to capture and de-orbit space debris using magnetic tethers.",
    stage: 'Scaling',
    progress: 85,
    needs: ['Government Relations', 'Series B'],
    owner: "Elon M. (Proxy)"
  }
];

const EXPERTS: Expert[] = [
  {
    id: 1,
    name: "Lydia Vane",
    role: "Venture Capital",
    image: "https://picsum.photos/100/100?grayscale&random=60",
    status: "Reviewing"
  },
  {
    id: 2,
    name: "Marcus Chen",
    role: "Fintech Strategy",
    image: "https://picsum.photos/100/100?grayscale&random=61",
    status: "Available"
  },
  {
    id: 3,
    name: "Dr. Elena Rostova",
    role: "AI Ethics",
    image: "https://picsum.photos/100/100?grayscale&random=62",
    status: "Reviewing"
  }
];

const STAGES = ['Ideation', 'Prototype', 'Validation', 'Scaling'];

const Incubator: React.FC = () => {
  return (
    <div className="min-h-screen bg-sym-dark text-sym-cream pt-24 pb-20">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Header Section */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
           <FadeIn>
              <span className="text-sym-gold uppercase tracking-[0.2em] text-xs font-bold block mb-4">Venture Lab</span>
              <h1 className="font-serif text-4xl md:text-5xl mb-2">The Incubator</h1>
              <p className="font-light text-white/60 max-w-xl">
                 Accelerating the next generation of titans.
              </p>
           </FadeIn>

           <FadeIn delay={200} className="md:max-w-xs w-full">
              <div className="bg-sym-charcoal/50 border border-sym-gold/30 p-4 rounded-sm flex items-start gap-3 backdrop-blur-sm shadow-[0_0_15px_rgba(197,160,89,0.05)]">
                 <Shield className="text-sym-gold flex-shrink-0 mt-1" size={18} />
                 <div>
                    <h4 className="text-xs uppercase tracking-widest font-bold text-sym-gold mb-1">House NDA Active</h4>
                    <p className="text-[10px] text-white/50 leading-relaxed">
                       All intellectual property viewed within this module is cryptographically timestamped and protected by the Society Charter.
                    </p>
                 </div>
              </div>
           </FadeIn>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
           
           {/* MAIN CANVAS: PROJECTS */}
           <div className="lg:col-span-3 space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                 <h3 className="font-serif text-2xl flex items-center gap-2">
                    <Activity size={20} className="text-sym-gold" />
                    Active Ventures
                 </h3>
                 <button className="text-xs uppercase tracking-widest text-sym-gold hover:text-white transition-colors relative group">
                    Submit Proposal
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-sym-gold transition-all duration-300 group-hover:w-full"></span>
                 </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {PROJECTS.map((project, idx) => (
                    <FadeIn key={project.id} delay={idx * 100}>
                       <div className="group bg-sym-charcoal border border-white/5 hover:border-sym-gold/50 transition-all duration-500 p-6 md:p-8 rounded-sm hover:shadow-[0_0_30px_rgba(0,0,0,0.5)] flex flex-col h-full relative overflow-hidden transform hover:-translate-y-1">
                          
                          {/* Hover Glow Effect */}
                          <div className="absolute top-0 right-0 w-64 h-64 bg-sym-gold/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

                          {/* Top Line */}
                          <div className="flex justify-between items-start mb-6 relative z-10">
                             <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/30">
                                <span className="w-1.5 h-1.5 bg-sym-gold rounded-full animate-pulse"></span>
                                {project.owner}
                             </div>
                             <span className="text-[10px] uppercase tracking-widest px-2 py-1 bg-white/5 rounded border border-white/10 group-hover:border-sym-gold/30 transition-colors">
                                {project.stage}
                             </span>
                          </div>

                          {/* Content */}
                          <h4 className="font-serif text-2xl text-sym-cream mb-4 group-hover:text-sym-gold transition-colors relative z-10">{project.title}</h4>
                          <p className="text-sm font-light text-white/60 leading-relaxed mb-8 flex-grow relative z-10">
                             {project.abstract}
                          </p>

                          {/* Progress Visualization */}
                          <div className="mb-8 relative z-10">
                             <div className="flex justify-between text-[10px] uppercase tracking-widest text-white/30 mb-2">
                                <span>Progress</span>
                                <span>{project.progress}%</span>
                             </div>
                             <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden flex">
                                {STAGES.map((stage, i) => {
                                   const isCompleted = STAGES.indexOf(project.stage) >= i;
                                   const isCurrent = STAGES.indexOf(project.stage) === i;
                                   
                                   return (
                                      <div key={stage} className="flex-1 px-px">
                                         <div className={`
                                            h-full rounded-full transition-all duration-1000
                                            ${isCompleted ? 'bg-sym-gold opacity-80' : 'bg-white/5'}
                                            ${isCurrent ? 'bg-sym-gold animate-pulse shadow-[0_0_10px_#c5a059]' : ''}
                                         `}></div>
                                      </div>
                                   );
                                })}
                             </div>
                             <div className="flex justify-between mt-2 text-[8px] uppercase tracking-widest text-white/20">
                                <span>Idea</span>
                                <span>Scale</span>
                             </div>
                          </div>

                          {/* Needs Tags */}
                          <div className="flex flex-wrap gap-2 pt-6 border-t border-white/5 relative z-10">
                             {project.needs.map(need => (
                                <span key={need} className="flex items-center gap-1.5 px-3 py-1.5 bg-sym-dark border border-white/10 rounded-sm text-[10px] uppercase tracking-widest text-white/50 hover:border-sym-gold/50 hover:text-sym-gold transition-colors cursor-help hover:shadow-[0_0_10px_rgba(197,160,89,0.1)]">
                                   {need.includes('Capital') && <Coins size={10} />}
                                   {need.includes('Legal') && <Scale size={10} />}
                                   {need.includes('Engineering') && <Code size={10} />}
                                   {need.includes('Partner') && <Users size={10} />}
                                   {!need.includes('Capital') && !need.includes('Legal') && !need.includes('Engineering') && !need.includes('Partner') && <Zap size={10} />}
                                   {need}
                                </span>
                             ))}
                          </div>

                          {/* Hover Overlay Action */}
                          <div className="absolute inset-0 bg-sym-gold/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                          <button className="absolute bottom-6 right-6 p-2 bg-sym-gold text-sym-dark rounded-full opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-lg hover:scale-110 z-20">
                             <ChevronRight size={20} />
                          </button>

                       </div>
                    </FadeIn>
                 ))}
              </div>
           </div>

           {/* SIDEBAR: EXPERT POOL */}
           <div className="lg:col-span-1 space-y-8">
              <FadeIn delay={300}>
                 <div className="bg-sym-charcoal border border-white/5 p-6 rounded-sm sticky top-24 hover:border-white/10 transition-colors">
                    <h3 className="font-serif text-xl mb-6 flex items-center gap-2">
                       <Briefcase size={18} className="text-sym-gold" />
                       Experts In-Residence
                    </h3>
                    <p className="text-xs text-white/50 mb-6 leading-relaxed">
                       Senior Fellows currently vetting projects. Connect to request specific mentorship.
                    </p>

                    <div className="space-y-4">
                       {EXPERTS.map((expert) => (
                          <div key={expert.id} className="group flex items-center gap-4 p-3 hover:bg-white/5 rounded-sm transition-colors cursor-pointer border border-transparent hover:border-white/5">
                             <div className="relative">
                                <img src={expert.image} alt={expert.name} className="w-10 h-10 rounded-full grayscale group-hover:grayscale-0 transition-all object-cover ring-2 ring-transparent group-hover:ring-sym-gold/50" />
                                {expert.status === 'Reviewing' && (
                                   <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-sym-gold rounded-full border-2 border-sym-charcoal" title="Reviewing Projects"></div>
                                )}
                             </div>
                             <div>
                                <h5 className="font-serif text-sm text-sym-cream group-hover:text-sym-gold transition-colors">{expert.name}</h5>
                                <p className="text-[10px] uppercase tracking-widest text-white/40">{expert.role}</p>
                             </div>
                             <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                                <ChevronRight size={14} className="text-white/40" />
                             </div>
                          </div>
                       ))}
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/5">
                       <button className="w-full py-3 text-xs uppercase tracking-widest font-bold border border-white/20 hover:border-sym-gold hover:text-sym-gold transition-colors flex items-center justify-center gap-2 hover:shadow-[0_0_15px_rgba(197,160,89,0.1)]">
                          View All Experts
                       </button>
                    </div>
                 </div>
              </FadeIn>

              {/* IP Ledger Mini */}
              <FadeIn delay={400}>
                 <div className="border border-dashed border-white/10 p-4 rounded-sm hover:border-sym-gold/30 transition-colors group">
                    <div className="flex items-center gap-2 text-white/40 mb-2 group-hover:text-sym-gold transition-colors">
                       <Lock size={12} />
                       <span className="text-[10px] uppercase tracking-widest">IP Ledger Status</span>
                    </div>
                    <div className="text-xs font-mono text-sym-gold opacity-70 group-hover:opacity-100 transition-opacity">
                       BLOCK: #992834-AF<br/>
                       HASH: 0x7f...3a2b<br/>
                       STATUS: SECURE
                    </div>
                 </div>
              </FadeIn>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Incubator;
