"use client";

import React from "react";
import FadeIn from "./FadeIn";
import Parallax from "./Parallax";
import { Wine, Users, MessageSquareQuote } from "lucide-react";

const Experience: React.FC = () => {
  const pillars = [
    {
      icon: <Wine className="w-8 h-8 text-sym-gold mb-6" />,
      title: "The Salon",
      description:
        "Access to private, members-only venues designed for dialectics and fine dining. Think heavy drapes, low light, and stiff drinks.",
      image: "https://picsum.photos/400/300?grayscale&random=10",
      speed: 0.05,
    },
    {
      icon: <Users className="w-8 h-8 text-sym-gold mb-6" />,
      title: "The Network",
      description:
        "A meticulously curated roster of industry titans and ambitious youth. We filter for intellect, drive, and character.",
      image: "https://picsum.photos/400/300?grayscale&random=11",
      speed: 0.1,
    },
    {
      icon: <MessageSquareQuote className="w-8 h-8 text-sym-gold mb-6" />,
      title: "The Discourse",
      description:
        "Weekly roundtables on unchartered ideas. No pitch decks, no small talk. Only deep dives into the future of humanity.",
      image: "https://picsum.photos/400/300?grayscale&random=12",
      speed: 0.15,
    },
  ];

  return (
    <section
      id="venues"
      className="py-24 md:py-32 bg-sym-dark text-sym-cream relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn>
            <span className="text-sym-gold uppercase tracking-widest text-xs font-bold block mb-4">
              The Venues
            </span>
            <h2 className="font-serif text-4xl md:text-5xl mb-6">
              Pillars of the Society
            </h2>
            <p className="font-light text-sym-cream/60 text-lg">
              Membership grants you more than access; it grants you a place in
              history.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {pillars.map((pillar, index) => (
            <div key={index}>
              {/* Apply staggered parallax to each card */}
              <Parallax speed={pillar.speed} className="h-full">
                <FadeIn delay={index * 150} className="group h-full">
                  <div className="bg-sym-charcoal p-8 border border-white/5 hover:border-sym-gold/30 transition-all duration-500 h-full flex flex-col items-center text-center shadow-lg shadow-black/20">
                    <div className="mb-6 relative overflow-hidden w-full h-48 grayscale group-hover:grayscale-0 transition-all duration-500 opacity-80 group-hover:opacity-100">
                      <img
                        src={pillar.image}
                        alt={pillar.title}
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all"></div>
                    </div>

                    {pillar.icon}

                    <h3 className="font-serif text-2xl mb-4 text-sym-cream group-hover:text-sym-gold transition-colors">
                      {pillar.title}
                    </h3>

                    <p className="font-light text-sm text-sym-cream/60 leading-relaxed flex-grow">
                      {pillar.description}
                    </p>
                  </div>
                </FadeIn>
              </Parallax>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
