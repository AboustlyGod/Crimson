"use client";

import React from "react";
import Link from "next/link";
import FadeIn from "./FadeIn";
import Parallax from "./Parallax";

const Philosophy: React.FC = () => {
  return (
    <section
      id="philosophy"
      className="py-24 md:py-32 bg-sym-cream text-sym-dark relative overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24">
          {/* Text Content */}
          <div className="w-full md:w-1/2 order-2 md:order-1">
            <FadeIn direction="up">
              <h4 className="text-sym-gold uppercase tracking-widest text-xs font-bold mb-4">
                The Philosophy
              </h4>
              <h2 className="font-serif text-4xl md:text-5xl mb-8 leading-tight">
                Beyond the Seminar. <br />
                <span className="italic text-sym-olive">
                  A curated lifestyle.
                </span>
              </h2>
              <div className="h-px w-24 bg-sym-dark/20 mb-8"></div>
            </FadeIn>

            <div className="space-y-6 text-sym-charcoal/80 font-light leading-relaxed text-lg">
              <FadeIn direction="up" delay={200}>
                <p>
                  Crimson is not merely a networking group; it is a return
                  to the Age of Enlightenment. We believe that the texture of
                  your mind matters more than the title on your business card.
                </p>
              </FadeIn>
              <FadeIn direction="up" delay={300}>
                <p>
                  In a world of digital noise, we offer analog depth. Our
                  members—ranging from seasoned CEOs to disruptive
                  prodigies—gather not to exchange contact details, but to
                  engage in &quot;The Great Conversation.&quot; Philosophy, art,
                  technology, and entrepreneurship collide in rooms draped in
                  velvet and steeped in history.
                </p>
              </FadeIn>
              <FadeIn direction="up" delay={400}>
                <p>We are building the agora for the 21st century.</p>
              </FadeIn>
            </div>

            <FadeIn direction="up" delay={500}>
              <div className="mt-10">
                <Link
                  href="/manifesto"
                  className="text-sm border-b border-sym-dark pb-1 uppercase tracking-widest hover:text-sym-gold hover:border-sym-gold transition-colors"
                >
                  Read Our Manifesto
                </Link>
              </div>
            </FadeIn>
          </div>

          {/* Image */}
          <div className="w-full md:w-1/2 order-1 md:order-2 relative">
            <FadeIn direction="up" delay={200}>
              <Parallax
                speed={0.1}
                className="relative aspect-[3/4] overflow-hidden"
              >
                <div className="absolute inset-0 border border-sym-dark/10 transform translate-x-4 translate-y-4 z-0"></div>
                <img
                  src="https://picsum.photos/600/800?grayscale&random=2"
                  alt="Intellectual conversation"
                  className="w-full h-full object-cover relative z-10 grayscale hover:grayscale-0 transition-all duration-700 ease-in-out"
                />
              </Parallax>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
