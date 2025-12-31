"use client";

import React from "react";
import Link from "next/link";
import FadeIn from "./FadeIn";
import { Scroll, Feather } from "lucide-react";

const Manifesto: React.FC = () => {
  return (
    <div className="min-h-screen bg-sym-cream text-sym-dark pt-32 pb-20">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <FadeIn>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-sym-gold mb-6 border border-sym-gold/20 px-4 py-2 rounded-full">
              <Feather size={16} />
              <span className="text-xs uppercase tracking-widest font-bold">
                The Founding Document
              </span>
            </div>
            <h1 className="font-serif text-5xl md:text-7xl mb-8 leading-tight">
              The Rejection of <br />
              <span className="italic text-sym-olive">The Average</span>.
            </h1>
            <div className="h-px w-32 bg-sym-dark/10 mx-auto"></div>
          </div>
        </FadeIn>

        <div className="prose prose-lg max-w-none font-altSerif text-xl md:text-2xl leading-relaxed text-sym-charcoal/90">
          <FadeIn delay={200}>
            <p className="first-letter:text-7xl first-letter:font-serif first-letter:mr-3 first-letter:float-left">
              We live in an age of infinite noise and zero signal. The digital
              commons, once promised as a library of Alexandria, has become a
              bazaar of distraction. We are drowning in information while
              starving for wisdom.
            </p>
          </FadeIn>

          <FadeIn delay={300}>
            <h3 className="font-serif text-3xl mt-12 mb-6 text-sym-dark">
              I. The Analog Imperative
            </h3>
            <p>
              Crimson asserts that deep work and deep connection cannot
              happen at the speed of a feed. We prioritize the analog: the heavy
              curtain, the printed page, the face-to-face debate. We believe
              that friction is necessary for traction.
            </p>
          </FadeIn>

          <FadeIn delay={400}>
            <h3 className="font-serif text-3xl mt-12 mb-6 text-sym-dark">
              II. The Texture of Mind
            </h3>
            <p>
              We reject the credentialism of the old world. A degree is a
              receipt, not a proof of intellect. We value the &quot;Texture of
              Mind&quot;—the ability to hold opposing ideas, to synthesize
              across disciplines, and to execute with relentless precision.
            </p>
          </FadeIn>

          <FadeIn delay={500}>
            <h3 className="font-serif text-3xl mt-12 mb-6 text-sym-dark">
              III. The Great Conversation
            </h3>
            <p>
              We are not here to network. We are here to build. To build
              companies, movements, and legacies. But before we build, we must
              understand. Crimson is the forge where ideas are tempered
              before they are unleashed upon the market.
            </p>
          </FadeIn>

          <FadeIn delay={600}>
            <div className="mt-16 p-12 bg-sym-dark text-sym-cream text-center border border-sym-gold/20 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-sym-gold"></div>
              <Scroll className="mx-auto mb-6 text-sym-gold" size={32} />
              <p className="font-serif italic text-2xl mb-8">
                &quot;I swear by my life and my love of it that I will never
                live for the sake of another man, nor ask another man to live
                for mine.&quot;
              </p>
              <Link
                href="/apply"
                className="bg-sym-gold text-sym-dark px-10 py-4 uppercase tracking-widest text-sm font-bold hover:bg-white transition-colors inline-block"
              >
                Apply for Membership
              </Link>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
};

export default Manifesto;
