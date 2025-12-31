"use client";

import React, { useState } from "react";
import Link from "next/link";
import FadeIn from "./FadeIn";
import { Plus, Minus, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const FAQS: FAQItem[] = [
  {
    category: "Membership",
    question: "What is the criteria for acceptance?",
    answer:
      "We prioritize intellectual curiosity, diverse experience, and a demonstratable history of unconventional thinking. Wealth is not a criteria, though solvency is required for dues. We look for the texture of your mind.",
  },
  {
    category: "Membership",
    question: "Can I apply if I do not have a sponsor?",
    answer:
      "Yes. While sponsorship by an existing Fellow expedites the vetting process, the committee reviews unsponsored applications quarterly. These require a more rigorous interview process.",
  },
  {
    category: "Events",
    question: "What is the dress code for Salons?",
    answer:
      "We adhere to a 'Creative Black Tie' or 'Academic Formal' aesthetic. We ask that members respect the atmosphere of the room. No activewear, no visible branding, no sneakers.",
  },
  {
    category: "Digital",
    question: "Is the digital platform secure?",
    answer:
      "All discourse within the digital salon is encrypted. We employ zero-knowledge proofs for voting and identity verification within the Incubator.",
  },
  {
    category: "General",
    question: "Are guests permitted?",
    answer:
      "Fellows are permitted one guest per quarter for general social hours. Specialized discourses and roundtables are strictly members-only to ensure candor.",
  },
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-sym-cream text-sym-dark pt-32 pb-20 relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

      <div className="container mx-auto px-6 md:px-12 max-w-4xl relative z-10">
        <FadeIn>
          <div className="text-center mb-20">
            <div className="w-16 h-16 mx-auto bg-sym-dark/5 text-sym-gold rounded-full flex items-center justify-center mb-6">
              <HelpCircle size={32} />
            </div>
            <h1 className="font-serif text-4xl md:text-5xl mb-6 text-sym-dark">
              The Oracle
            </h1>
            <p className="font-light text-sym-charcoal/70 max-w-lg mx-auto text-lg">
              Common inquiries regarding the customs, protocols, and benefits of
              the Society.
            </p>
          </div>
        </FadeIn>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <FadeIn key={index} delay={index * 100}>
              <div
                className={`border transition-all duration-300 ${openIndex === index
                    ? "bg-white border-sym-gold shadow-xl shadow-sym-dark/5"
                    : "bg-white/50 border-sym-dark/10 hover:border-sym-dark/30"
                  }`}
              >
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full text-left p-6 md:p-8 flex items-center justify-between group"
                >
                  <span
                    className={`font-serif text-xl transition-colors ${openIndex === index ? "text-sym-gold" : "text-sym-dark"
                      }`}
                  >
                    {faq.question}
                  </span>
                  <span
                    className={`text-sym-gold transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""
                      }`}
                  >
                    {openIndex === index ? (
                      <Minus size={20} />
                    ) : (
                      <Plus size={20} />
                    )}
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index
                      ? "max-h-96 opacity-100"
                      : "max-h-0 opacity-0"
                    }`}
                >
                  <div className="p-6 md:p-8 pt-0 text-sym-charcoal/70 leading-relaxed font-light text-lg">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={600}>
          <div className="mt-20 text-center p-12 border border-sym-dark/10 bg-white/50">
            <h3 className="font-serif text-2xl mb-4">Still have inquiries?</h3>
            <p className="text-sym-charcoal/60 mb-8">
              The Concierge is available for specific requests.
            </p>
            <Link
              href="/contact"
              className="bg-sym-dark text-sym-cream px-8 py-3 text-xs uppercase tracking-widest font-bold hover:bg-sym-gold hover:text-sym-dark transition-colors inline-block"
            >
              Contact Support
            </Link>
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default FAQ;
