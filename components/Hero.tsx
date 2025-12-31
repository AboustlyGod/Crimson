"use client";

import React from "react";
import Link from "next/link";
import FadeIn from "./FadeIn";

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-sym-cream">
      {/* Cloud Texture - Editorial/Gucci Style
          - Abstract, high-key, off-white
          - Barely visible texture
          - No literal shapes, no horizon
       */}
      <div className="absolute inset-0 z-0 opacity-40 mix-blend-multiply pointer-events-none">
        <img
          src="/images/hero-cloud.png"
          alt=""
          className="w-full h-full object-cover grayscale opacity-50 blur-[1px]"
        />
      </div>

      {/* Content Layer */}
      <div className="relative z-10 text-center">
        <FadeIn delay={200} duration={1.5}>
          <h1 className="font-neva text-[12vw] md:text-[15vw] leading-[0.8] text-sym-dark tracking-tighter mb-4 mix-blend-darken opacity-90">
            Crimson
          </h1>
        </FadeIn>

        <FadeIn delay={600} duration={1.2}>
          <div className="flex flex-col items-center gap-6">
            <p className="font-sans text-xs md:text-sm tracking-[0.3em] uppercase text-sym-charcoal/60 max-w-sm mx-auto leading-relaxed">
              Where Ambition Meets Wisdom
            </p>

            <Link
              href="/apply"
              className="mt-8 text-[10px] uppercase tracking-[0.25em] text-sym-dark border-b border-sym-dark/20 pb-1 hover:border-sym-gold hover:text-sym-gold transition-all duration-500"
            >
              Request Candidacy
            </Link>
          </div>
        </FadeIn>
      </div>

      {/* Scroll indicator - Minimal */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-px h-12 bg-sym-dark/10"></div>
      </div>
    </section>
  );
};

export default Hero;
