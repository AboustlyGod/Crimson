"use client";

import React from "react";
import Link from "next/link";
import FadeIn from "./FadeIn";
import Parallax from "./Parallax";

const Membership: React.FC = () => {
    return (
        <section
            id="membership"
            className="py-32 bg-sym-cream relative flex items-center justify-center overflow-hidden"
        >
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-sym-dark to-transparent opacity-10 pointer-events-none"></div>

            <div className="absolute bottom-0 right-0 pointer-events-none z-0">
                <Parallax speed={-0.15}>
                    <div className="w-64 h-64 bg-sym-gold opacity-5 rounded-full blur-3xl transform translate-x-1/2 translate-y-1/2"></div>
                </Parallax>
            </div>

            <div className="absolute top-20 left-10 pointer-events-none z-0">
                <Parallax speed={0.05}>
                    <div className="w-32 h-32 bg-sym-olive opacity-5 rounded-full blur-3xl"></div>
                </Parallax>
            </div>

            <div className="container mx-auto px-6 text-center relative z-10">
                <FadeIn direction="up">
                    <div className="border border-sym-dark/10 bg-white p-12 md:p-20 max-w-4xl mx-auto shadow-2xl shadow-sym-dark/5 backdrop-blur-sm bg-white/95">
                        <span className="text-sym-olive uppercase tracking-[0.2em] text-xs font-bold block mb-6">
                            Membership
                        </span>

                        <h2 className="font-serif text-4xl md:text-6xl text-sym-dark mb-8 leading-tight">
                            Join the <span className="italic text-sym-gold">Few</span>.
                        </h2>

                        <div className="w-16 h-px bg-sym-gold mx-auto mb-8"></div>

                        <p className="font-altSerif text-xl md:text-2xl text-sym-dark/70 mb-12 italic max-w-2xl mx-auto">
                            &quot;Admission is selective. We value the texture of your mind
                            over the title on your business card.&quot;
                        </p>

                        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                            <Link
                                href="/apply"
                                className="btn-shine bg-sym-dark text-sym-cream px-10 py-4 uppercase tracking-widest text-sm hover:bg-sym-gold hover:text-sym-dark transition-all duration-300 w-full md:w-auto transform hover:scale-105 hover:shadow-xl relative overflow-hidden"
                            >
                                Begin Application
                            </Link>
                            <button className="px-10 py-4 uppercase tracking-widest text-sm text-sym-dark border border-sym-dark/20 hover:border-sym-dark transition-all duration-300 w-full md:w-auto">
                                View Tiers
                            </button>
                        </div>

                        <p className="mt-8 text-xs text-sym-dark/40 uppercase tracking-wide">
                            Applications reviewed quarterly
                        </p>
                    </div>
                </FadeIn>
            </div>
        </section>
    );
};

export default Membership;
