"use client";

import React from "react";
import Link from "next/link";
import { Instagram, Twitter, Linkedin, ArrowRight } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-sym-dark text-sym-cream py-20 border-t border-white/5 font-sans relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Brand Column (Span 4) */}
          <div className="md:col-span-4 flex flex-col justify-between h-full">
            <div>
              <h3 className="font-serif text-3xl text-sym-cream mb-6">
                Crimson
              </h3>
              <p className="text-sym-cream/60 font-light leading-relaxed max-w-xs mb-8">
                A selective society for the exchange of unchartered ideas. Est.
                MMXXIV.
              </p>
            </div>
            <div className="flex gap-6 mt-auto">
              <a
                href="#"
                className="text-sym-cream/60 hover:text-sym-gold transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="text-sym-cream/60 hover:text-sym-gold transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="text-sym-cream/60 hover:text-sym-gold transition-colors"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Links Columns (Span 2 each) */}
          <div className="md:col-span-2">
            <h4 className="text-sym-gold text-xs uppercase tracking-[0.2em] font-bold mb-6">
              Manifesto
            </h4>
            <ul className="space-y-4 text-sm font-light text-sym-cream/70">
              <li>
                <Link
                  href="/"
                  className="hover:text-sym-cream transition-colors text-left"
                >
                  Our Philosophy
                </Link>
              </li>
              <li>
                <Link
                  href="/directory"
                  className="hover:text-sym-cream transition-colors text-left"
                >
                  The Founders
                </Link>
              </li>
              <li>
                <Link
                  href="/library"
                  className="hover:text-sym-cream transition-colors text-left"
                >
                  Journal
                </Link>
              </li>
              <li>
                <Link
                  href="/apply"
                  className="hover:text-sym-cream transition-colors text-left"
                >
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-sym-gold text-xs uppercase tracking-[0.2em] font-bold mb-6">
              Support
            </h4>
            <ul className="space-y-4 text-sm font-light text-sym-cream/70">
              <li>
                <Link
                  href="/faq"
                  className="hover:text-sym-cream transition-colors text-left"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-sym-cream transition-colors text-left"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-sym-cream transition-colors text-left"
                >
                  Membership Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Column (Span 4) */}
          <div className="md:col-span-4">
            <h4 className="text-sym-gold text-xs uppercase tracking-[0.2em] font-bold mb-6">
              The Digest
            </h4>
            <p className="text-sym-cream/60 font-light text-sm mb-6">
              Receive curated discourse and event invitations.
            </p>
            <form className="relative group">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-transparent border-b border-sym-gold/30 py-3 pr-10 text-sym-cream placeholder-sym-cream/30 focus:outline-none focus:border-sym-gold transition-colors"
              />
              <button
                type="submit"
                className="absolute right-0 top-1/2 -translate-y-1/2 text-sym-gold opacity-70 hover:opacity-100 transition-opacity"
              >
                <ArrowRight size={20} />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-sym-cream/30 uppercase tracking-widest">
          <p>© 2025 Crimson.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <Link
              href="/privacy"
              className="hover:text-sym-gold transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-sym-gold transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
